// Geradores imprimíveis — caça-palavras, palavras cruzadas, bingo de
// revisão e flashcards/memória, gerados 100% no navegador (sem IA paga).
// Rota do coordenador: #/imprimiveis
// CSS próprio: css/imprimiveis.css (classes imp-* + pq-* existentes).
// Impressão segue o padrão do mapa da sala: body.pq-imprimindo +
// window.print() + limpeza no afterprint (sem timeout curto que quebre
// a prévia; só uma rede de segurança longa, como no mapa).
window.PACK_VIEWS = window.PACK_VIEWS || {};
(function () {
  "use strict";

  var LS_CHAVE = "imp-imprimiveis-v1";
  var TIPOS = [
    { id: "caca", rotulo: "Caça-palavras", cor: "azul" },
    { id: "cruzadas", rotulo: "Palavras cruzadas", cor: "vermelho" },
    { id: "bingo", rotulo: "Bingo de revisão", cor: "verde" },
    { id: "flash", rotulo: "Flashcards / memória", cor: "amarelo" }
  ];
  var LIMITES = { caca: 24, cruzadas: 20, bingo: 60, flash: 40 };
  var MINIMOS = { caca: 3, cruzadas: 3, bingo: 4, flash: 2 };
  var MAX_LETRAS_GRADE = 16;

  var EXEMPLO = {
    titulo: "Revisão de Ciências",
    texto: [
      "Fotossíntese: Processo em que a planta produz o próprio alimento usando luz",
      "Oxigênio: Gás liberado pelas plantas e usado na respiração",
      "Raiz: Parte da planta que absorve água e sais do solo",
      "Folha: Parte da planta onde acontece a maior parte da fotossíntese",
      "Semente: Parte da planta que pode gerar uma nova planta",
      "Polinização: Transporte do pólen até a parte feminina da flor",
      "Herbívoro: Animal que se alimenta de plantas",
      "Carnívoro: Animal que se alimenta de outros animais",
      "Predador: Animal que caça outro para se alimentar",
      "Habitat: Lugar onde um ser vivo vive e encontra o que precisa",
      "Ecossistema: Conjunto dos seres vivos e do ambiente onde vivem",
      "Decompositor: Ser vivo que transforma restos de outros seres em nutrientes",
      "Evaporação: Passagem da água do estado líquido para o gasoso",
      "Condensação: Passagem do vapor de água para gotinhas, formando nuvens",
      "Precipitação: Água que cai das nuvens, como chuva ou granizo",
      "Gravidade: Força que atrai os corpos para a Terra"
    ].join("\n")
  };

  // ---------- utilidades ----------
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  // "São Paulo" -> "SAOPAULO" (sem acento/espaço, só letras e números)
  function palavraGrade(termo) {
    return String(termo || "")
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .toUpperCase().replace(/[^A-Z0-9]/g, "");
  }
  function hashSeed(seed) {
    if (typeof seed === "number" && isFinite(seed)) return seed >>> 0;
    var s = String(seed == null ? "professor-cansado" : seed), h = 2166136261;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  // RNG determinístico (mulberry32) — mesmo seed, mesmo resultado.
  function rngDe(seed) {
    var a = hashSeed(seed);
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function embaralha(lista, rng) {
    var a = lista.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rng() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  // ---------- leitura da lista ----------
  // Uma linha por termo: "termo", "termo: dica" ou "termo - dica".
  // O formato com " - " só é aceito com espaços dos dois lados do traço
  // (assim "meio-ambiente" continua sendo um termo só).
  function parseTermos(texto) {
    var itens = [], duplicados = [], invalidos = [], vistos = {};
    String(texto || "").split(/\r?\n/).forEach(function (linhaBruta, idx) {
      var linha = linhaBruta.trim();
      if (!linha) return;
      var termo = linha, dica = "";
      var iDois = linha.indexOf(":");
      if (iDois > 0) {
        termo = linha.slice(0, iDois).trim();
        dica = linha.slice(iDois + 1).trim();
      } else {
        var m = linha.match(/^(.+?)\s+[-–—]\s+(.+)$/);
        if (m && m[1].trim().length <= 40) { termo = m[1].trim(); dica = m[2].trim(); }
      }
      termo = termo.replace(/\s+/g, " ");
      var palavra = palavraGrade(termo);
      if (!termo || palavra.length < 2) {
        invalidos.push({ linha: idx + 1, texto: linha, motivo: "termo curto demais (mínimo de 2 letras)" });
        return;
      }
      if (vistos[palavra]) { duplicados.push(termo); return; }
      vistos[palavra] = true;
      itens.push({ termo: termo, dica: dica, palavra: palavra, linha: idx + 1 });
    });
    return { itens: itens, duplicados: duplicados, invalidos: invalidos };
  }

  function validar(itens, tipo, extras) {
    extras = extras || {};
    var erros = [], avisos = [];
    var min = MINIMOS[tipo] || 3;
    if (itens.length < min) {
      erros.push("Faltam termos: " + rotuloTipo(tipo) + " precisa de pelo menos " + min +
        " (você tem " + itens.length + "). Cole mais linhas ou toque em “Usar exemplo”.");
    }
    if (tipo === "caca" || tipo === "cruzadas") {
      var longos = itens.filter(function (i) { return i.palavra.length > MAX_LETRAS_GRADE; });
      if (longos.length) {
        erros.push("Termo longo demais para a grade (máximo de " + MAX_LETRAS_GRADE + " letras): " +
          longos.map(function (i) { return "“" + i.termo + "” (" + i.palavra.length + " letras)"; }).join(", ") +
          ". Encurte ou tire da lista.");
      }
    }
    var semDica = itens.filter(function (i) { return !i.dica; }).length;
    if (tipo === "cruzadas" && semDica) {
      avisos.push(semDica + " termo(s) sem dica: na folha eles entram como “Termo da revisão” numerado — " +
        "complete as dicas no formato “termo: dica” para a cruzada fazer sentido sozinha.");
    }
    if (tipo === "flash" && extras.modoFlash === "memoria" && semDica) {
      avisos.push(semDica + " termo(s) sem dica ficaram fora do jogo da memória (sem dica não há par para encontrar).");
    }
    if (tipo === "bingo" && itens.length >= min && itens.length < 24) {
      avisos.push("Com " + itens.length + " termos a cartela sai menor que 5×5 — com 24 ou mais termos ela vira 5×5 com centro livre.");
    }
    if (extras.foraDoLimite) {
      avisos.push("Usando os primeiros " + LIMITES[tipo] + " termos; " + extras.foraDoLimite +
        " ficaram de fora desta folha (limite do " + rotuloTipo(tipo) + ").");
    }
    return { erros: erros, avisos: avisos };
  }
  function rotuloTipo(tipo) {
    var t = TIPOS.filter(function (x) { return x.id === tipo; })[0];
    return t ? t.rotulo.toLowerCase() : tipo;
  }
  function preparar(itens, tipo) {
    var limite = LIMITES[tipo] || 40;
    return { usados: itens.slice(0, limite), foraDoLimite: Math.max(0, itens.length - limite) };
  }

  // ---------- caça-palavras ----------
  var DIRECOES = [
    { dx: 1, dy: 0 }, { dx: -1, dy: 0 }, { dx: 0, dy: 1 }, { dx: 0, dy: -1 },
    { dx: 1, dy: 1 }, { dx: -1, dy: 1 }, { dx: 1, dy: -1 }, { dx: -1, dy: -1 }
  ];
  var LETRAS_ENCHIMENTO = "AAAAEEEIIIOOOUUURRRSSSTTTNNNMMMCCCLLLPPPVVDDGGHHBBFFQQZZJXKYW";

  function gerarCacaPalavras(itens, seed) {
    var rng = rngDe(seed);
    var ordenados = itens.slice().sort(function (a, b) { return b.palavra.length - a.palavra.length; });
    var maior = ordenados.length ? ordenados[0].palavra.length : 0;
    var tamanho = Math.max(10, maior + 2, Math.ceil(Math.sqrt(ordenados.length * 14)));
    tamanho = Math.min(20, tamanho);
    var melhor = null;
    for (var tentativa = 0; tentativa < 6 && tamanho <= 20; tentativa++) {
      var grade = [], y, x;
      for (y = 0; y < tamanho; y++) { grade.push(new Array(tamanho).fill("")); }
      var colocadas = [], naoColocadas = [];
      ordenados.forEach(function (item) {
        var palavra = item.palavra, melhorPos = null;
        for (var t = 0; t < 300; t++) {
          var dir = DIRECOES[Math.floor(rng() * DIRECOES.length)];
          var x0 = Math.floor(rng() * tamanho), y0 = Math.floor(rng() * tamanho);
          var x1 = x0 + dir.dx * (palavra.length - 1), y1 = y0 + dir.dy * (palavra.length - 1);
          if (x1 < 0 || y1 < 0 || x1 >= tamanho || y1 >= tamanho) continue;
          var cruzamentos = 0, ok = true;
          for (var i = 0; i < palavra.length; i++) {
            var c = grade[y0 + dir.dy * i][x0 + dir.dx * i];
            if (c && c !== palavra[i]) { ok = false; break; }
            if (c) cruzamentos++;
          }
          if (!ok) continue;
          var pontos = cruzamentos * 10 + rng() * 4;
          if (!melhorPos || pontos > melhorPos.pontos) {
            melhorPos = { x: x0, y: y0, dx: dir.dx, dy: dir.dy, pontos: pontos };
            if (cruzamentos >= 2) break;
          }
        }
        if (!melhorPos) { naoColocadas.push(item); return; }
        for (var i2 = 0; i2 < palavra.length; i2++) {
          grade[melhorPos.y + melhorPos.dy * i2][melhorPos.x + melhorPos.dx * i2] = palavra[i2];
        }
        colocadas.push({ termo: item.termo, dica: item.dica, palavra: palavra,
          x: melhorPos.x, y: melhorPos.y, dx: melhorPos.dx, dy: melhorPos.dy });
      });
      var resultado = { tamanho: tamanho, grade: grade, colocadas: colocadas, naoColocadas: naoColocadas };
      if (!melhor || colocadas.length > melhor.colocadas.length) melhor = resultado;
      if (!naoColocadas.length) break;
      tamanho++;
    }
    // preenche os vazios com letras plausíveis em português
    for (var yy = 0; yy < melhor.tamanho; yy++) {
      for (var xx = 0; xx < melhor.tamanho; xx++) {
        if (!melhor.grade[yy][xx]) {
          melhor.grade[yy][xx] = LETRAS_ENCHIMENTO[Math.floor(rng() * LETRAS_ENCHIMENTO.length)];
        }
      }
    }
    melhor.grade = melhor.grade.map(function (linha) { return linha.join(""); });
    var destaque = {};
    melhor.colocadas.forEach(function (c) {
      for (var i = 0; i < c.palavra.length; i++) destaque[(c.x + c.dx * i) + "," + (c.y + c.dy * i)] = true;
    });
    melhor.destaque = destaque;
    return melhor;
  }

  // ---------- palavras cruzadas ----------
  function gerarCruzadas(itens, seed) {
    var rng = rngDe(seed);
    var base = itens.slice().sort(function (a, b) { return b.palavra.length - a.palavra.length; });
    var melhor = null;
    var reinicios = Math.min(16, 4 + base.length);
    for (var r = 0; r < reinicios; r++) {
      var ordem = r === 0 ? base.slice()
        : embaralha(base, rng).sort(function (a, b) { return (b.palavra.length - a.palavra.length) + (rng() - 0.5) * 4; });
      var tentativa = montarCruzada(ordem, rng);
      if (!melhor || tentativa.colocadas.length > melhor.colocadas.length ||
          (tentativa.colocadas.length === melhor.colocadas.length && tentativa.area < melhor.area)) {
        melhor = tentativa;
      }
      if (melhor.colocadas.length === base.length && r >= 2) break;
    }
    return finalizarCruzada(melhor, itens);
  }

  function montarCruzada(ordem, rng) {
    var celulas = {}; // "x,y" -> {letra, dirs:{h:bool,v:bool}}
    var colocadas = [];
    function chave(x, y) { return x + "," + y; }
    function pode(palavra, x0, y0, dir) {
      var dx = dir === "h" ? 1 : 0, dy = dir === "v" ? 1 : 0, cruzamentos = 0;
      if (celulas[chave(x0 - dx, y0 - dy)]) return -1;
      if (celulas[chave(x0 + dx * palavra.length, y0 + dy * palavra.length)]) return -1;
      for (var i = 0; i < palavra.length; i++) {
        var x = x0 + dx * i, y = y0 + dy * i, cel = celulas[chave(x, y)];
        if (cel) {
          if (cel.letra !== palavra[i] || cel.dirs[dir]) return -1;
          cruzamentos++;
        } else {
          // vizinho perpendicular ocupado = palavra colada na outra (inválido)
          if (celulas[chave(x + dy, y + dx)] || celulas[chave(x - dy, y - dx)]) return -1;
        }
      }
      return cruzamentos;
    }
    function limites() {
      var xs = colocadas.map(function (c) { return c.x; }), ys = colocadas.map(function (c) { return c.y; });
      colocadas.forEach(function (c) {
        xs.push(c.x + (c.dir === "h" ? c.palavra.length - 1 : 0));
        ys.push(c.y + (c.dir === "v" ? c.palavra.length - 1 : 0));
      });
      return { minX: Math.min.apply(null, xs), maxX: Math.max.apply(null, xs),
               minY: Math.min.apply(null, ys), maxY: Math.max.apply(null, ys) };
    }
    function poe(item, x0, y0, dir) {
      var dx = dir === "h" ? 1 : 0, dy = dir === "v" ? 1 : 0;
      for (var i = 0; i < item.palavra.length; i++) {
        var k = chave(x0 + dx * i, y0 + dy * i);
        if (!celulas[k]) celulas[k] = { letra: item.palavra[i], dirs: {} };
        celulas[k].dirs[dir] = true;
      }
      colocadas.push({ termo: item.termo, dica: item.dica, palavra: item.palavra, x: x0, y: y0, dir: dir });
    }

    var pendentes = ordem.slice();
    if (pendentes.length) poe(pendentes.shift(), 0, 0, "h");
    var progresso = true;
    while (pendentes.length && progresso) {
      progresso = false;
      var restantes = [];
      pendentes.forEach(function (item) {
        var melhorPos = null;
        colocadas.forEach(function (c) {
          var cdx = c.dir === "h" ? 1 : 0, cdy = c.dir === "v" ? 1 : 0;
          for (var i = 0; i < c.palavra.length; i++) {
            for (var j = 0; j < item.palavra.length; j++) {
              if (c.palavra[i] !== item.palavra[j]) continue;
              var dir = c.dir === "h" ? "v" : "h";
              var x0 = c.x + cdx * i - (dir === "h" ? j : 0);
              var y0 = c.y + cdy * i - (dir === "v" ? j : 0);
              var cruz = pode(item.palavra, x0, y0, dir);
              if (cruz < 1) continue;
              var lim = limites();
              var largura = Math.max(lim.maxX, x0 + (dir === "h" ? item.palavra.length - 1 : 0)) - Math.min(lim.minX, x0) + 1;
              var altura = Math.max(lim.maxY, y0 + (dir === "v" ? item.palavra.length - 1 : 0)) - Math.min(lim.minY, y0) + 1;
              var pontos = cruz * 100 - largura * altura - Math.max(largura, altura) * 30 + rng() * 6;
              if (!melhorPos || pontos > melhorPos.pontos) melhorPos = { x: x0, y: y0, dir: dir, pontos: pontos };
            }
          }
        });
        if (melhorPos) { poe(item, melhorPos.x, melhorPos.y, melhorPos.dir); progresso = true; }
        else restantes.push(item);
      });
      pendentes = restantes;
    }
    var lim2 = colocadas.length ? limites() : { minX: 0, maxX: 0, minY: 0, maxY: 0 };
    return { celulas: celulas, colocadas: colocadas, naoColocadas: pendentes,
             area: (lim2.maxX - lim2.minX + 1) * (lim2.maxY - lim2.minY + 1) };
  }

  function finalizarCruzada(montada, itensOriginais) {
    var colocadas = montada.colocadas;
    if (!colocadas.length) {
      return { largura: 0, altura: 0, grade: [], colocadas: [], naoColocadas: itensOriginais.slice(),
               horizontais: [], verticais: [] };
    }
    var minX = Math.min.apply(null, colocadas.map(function (c) { return c.x; }));
    var minY = Math.min.apply(null, colocadas.map(function (c) { return c.y; }));
    var maxX = Math.max.apply(null, colocadas.map(function (c) { return c.x + (c.dir === "h" ? c.palavra.length - 1 : 0); }));
    var maxY = Math.max.apply(null, colocadas.map(function (c) { return c.y + (c.dir === "v" ? c.palavra.length - 1 : 0); }));
    var largura = maxX - minX + 1, altura = maxY - minY + 1;
    var grade = [], numeros = {}, proximo = 1, y, x;
    for (y = 0; y < altura; y++) grade.push(new Array(largura).fill(""));
    colocadas.forEach(function (c) {
      c.x -= minX; c.y -= minY;
      var dx = c.dir === "h" ? 1 : 0, dy = c.dir === "v" ? 1 : 0;
      for (var i = 0; i < c.palavra.length; i++) grade[c.y + dy * i][c.x + dx * i] = c.palavra[i];
    });
    // numeração clássica: ordem de leitura da casa inicial
    var inicios = colocadas.slice().sort(function (a, b) { return a.y - b.y || a.x - b.x; });
    inicios.forEach(function (c) {
      var k = c.x + "," + c.y;
      if (!numeros[k]) numeros[k] = proximo++;
      c.numero = numeros[k];
    });
    var semDica = 0;
    colocadas.forEach(function (c) {
      if (!c.dica) { semDica++; c.dicaExibida = "Termo da revisão " + semDica; }
      else c.dicaExibida = c.dica;
    });
    var ordena = function (a, b) { return a.numero - b.numero; };
    return {
      largura: largura, altura: altura,
      // casa vazia vira espaço para a linha não encolher ao virar string
      grade: grade.map(function (l) {
        return l.map(function (c) { return c || " "; }).join("");
      }),
      numeros: numeros,
      colocadas: colocadas,
      naoColocadas: montada.naoColocadas,
      horizontais: colocadas.filter(function (c) { return c.dir === "h"; }).sort(ordena),
      verticais: colocadas.filter(function (c) { return c.dir === "v"; }).sort(ordena)
    };
  }

  // ---------- bingo ----------
  function tamanhoBingo(n) {
    if (n >= 24) return { lado: 5, casas: 24, centroLivre: true };
    if (n >= 16) return { lado: 4, casas: 16, centroLivre: false };
    if (n >= 8) return { lado: 3, casas: 8, centroLivre: true };
    return { lado: 2, casas: 4, centroLivre: false };
  }
  function gerarBingo(itens, quantidade, seed) {
    var rng = rngDe(seed);
    var qtd = Math.max(1, Math.min(40, parseInt(quantidade, 10) || 1));
    var fmt = tamanhoBingo(itens.length);
    var cartelas = [], assinaturas = {};
    for (var n = 0; n < qtd; n++) {
      var casas = null;
      for (var t = 0; t < 200; t++) {
        var sorteados = embaralha(itens, rng).slice(0, fmt.casas)
          .map(function (i) { return i.termo; });
        var candidata = [];
        var pos = 0, centro = Math.floor(fmt.lado * fmt.lado / 2);
        for (var c = 0; c < fmt.lado * fmt.lado; c++) {
          candidata.push(fmt.centroLivre && c === centro ? null : sorteados[pos++]);
        }
        var assinatura = candidata.join("|");
        if (!assinaturas[assinatura] || t === 199) { assinaturas[assinatura] = true; casas = candidata; break; }
      }
      cartelas.push({ numero: n + 1, casas: casas });
    }
    return { lado: fmt.lado, centroLivre: fmt.centroLivre, cartelas: cartelas,
             chamada: embaralha(itens, rng) };
  }

  // ---------- flashcards / memória ----------
  function gerarFlashcards(itens, modo, seed) {
    var rng = rngDe(seed);
    if (modo === "memoria") {
      var comDica = itens.filter(function (i) { return i.dica; });
      var semDica = itens.filter(function (i) { return !i.dica; });
      var cartas = [];
      comDica.forEach(function (item, idx) {
        cartas.push({ tipo: "termo", texto: item.termo, par: idx });
        cartas.push({ tipo: "dica", texto: item.dica, par: idx });
      });
      return { modo: "memoria", cartas: embaralha(cartas, rng),
               pares: comDica, fora: semDica };
    }
    return { modo: "frente-verso", pares: itens.slice(), fora: [] };
  }

  // ---------- estado salvo ----------
  function estadoPadrao() {
    return { tipo: "caca", titulo: "", turma: "", texto: "", qtdBingo: 20,
             gabarito: true, modoFlash: "frente-verso", seed: 7 };
  }
  function lerEstado() {
    var estado = estadoPadrao();
    try {
      var bruto = window.localStorage && window.localStorage.getItem(LS_CHAVE);
      if (bruto) {
        var salvo = JSON.parse(bruto);
        Object.keys(estado).forEach(function (k) { if (salvo[k] != null) estado[k] = salvo[k]; });
      }
    } catch (e) { /* sem localStorage: segue com o padrão */ }
    if (!TIPOS.some(function (t) { return t.id === estado.tipo; })) estado.tipo = "caca";
    estado.qtdBingo = Math.max(1, Math.min(40, parseInt(estado.qtdBingo, 10) || 20));
    return estado;
  }
  function salvarEstado(estado) {
    try { if (window.localStorage) window.localStorage.setItem(LS_CHAVE, JSON.stringify(estado)); }
    catch (e) { /* aparelho sem espaço: não trava a tela */ }
  }

  // ---------- folhas (prévia = impressão) ----------
  function hojeBR() {
    var d = new Date();
    var p = function (n) { return (n < 10 ? "0" : "") + n; };
    return p(d.getDate()) + "/" + p(d.getMonth() + 1) + "/" + d.getFullYear();
  }
  function tituloFolha(estado) {
    if (estado.titulo && estado.titulo.trim()) return estado.titulo.trim();
    return { caca: "Caça-palavras de revisão", cruzadas: "Palavras cruzadas de revisão",
             bingo: "Bingo de revisão", flash: "Flashcards de revisão" }[estado.tipo];
  }
  function cabecalhoFolha(estado, selo, comNome) {
    return '<div class="imp-folha-topo">' +
      '<div><p class="imp-kicker">Atividade de revisão</p>' +
      '<h2 class="imp-folha-titulo">' + esc(tituloFolha(estado)) + "</h2></div>" +
      '<span class="imp-selo imp-selo-' + esc(selo.cor) + '">' + esc(selo.texto) + "</span></div>" +
      (comNome
        ? '<div class="imp-nome"><span class="imp-nome-longo">Nome:</span>' +
          "<span>Turma: " + esc(estado.turma || "") + "</span>" +
          "<span>Data: " + hojeBR() + "</span></div>"
        : '<p class="imp-folha-meta">' + (estado.turma ? "Turma: " + esc(estado.turma) + " · " : "") +
          hojeBR() + "</p>");
  }
  function rodapeFolha(texto) {
    return '<div class="imp-folha-rodape"><span>' + esc(texto) +
      '</span></div>';
  }
  function folha(estado, selo, comNome, corpo, rodape, extraClasse) {
    return '<article class="imp-folha' + (extraClasse ? " " + extraClasse : "") + '">' +
      cabecalhoFolha(estado, selo, comNome) + corpo + rodapeFolha(rodape) + "</article>";
  }

  function folhasCaca(estado, itens) {
    var r = gerarCacaPalavras(itens, estado.seed);
    function gradeHTML(gabarito) {
      var celulas = "";
      for (var y = 0; y < r.tamanho; y++) {
        for (var x = 0; x < r.tamanho; x++) {
          var marca = gabarito && r.destaque[x + "," + y];
          celulas += '<span class="imp-celula' + (marca ? " imp-marca" : "") + '">' + esc(r.grade[y][x]) + "</span>";
        }
      }
      return '<div class="imp-grade imp-grade-caca" style="--imp-cols:' + r.tamanho +
        '" role="img" aria-label="Grade do caça-palavras com ' + r.tamanho + " por " + r.tamanho + ' letras">' +
        celulas + "</div>";
    }
    var lista = '<h3 class="imp-subtitulo">Encontre estas palavras</h3><ul class="imp-palavras">' +
      r.colocadas.map(function (c) { return "<li>" + esc(c.termo) + "</li>"; }).join("") + "</ul>" +
      '<p class="imp-instrucao">As palavras podem estar na horizontal, vertical ou diagonal — de frente ou de trás para frente. Circule cada uma que encontrar.</p>';
    var folhas = [folha(estado, { texto: "Caça-palavras", cor: "azul" }, true,
      gradeHTML(false) + lista, r.colocadas.length + " palavras escondidas")];
    if (estado.gabarito) {
      folhas.push(folha(estado, { texto: "Gabarito", cor: "vermelho" }, false,
        gradeHTML(true) + lista, "Gabarito — folha do professor", "imp-folha-gabarito"));
    }
    return { html: folhas.join(""), resultado: r };
  }

  function folhasCruzadas(estado, itens) {
    var r = gerarCruzadas(itens, estado.seed);
    function gradeHTML(gabarito) {
      var celulas = "";
      for (var y = 0; y < r.altura; y++) {
        for (var x = 0; x < r.largura; x++) {
          var letra = r.grade[y][x];
          if (!letra || letra === " ") { celulas += '<span class="imp-celula imp-celula-vazia" aria-hidden="true"></span>'; continue; }
          var num = r.numeros[x + "," + y];
          celulas += '<span class="imp-celula imp-celula-cruzada">' +
            (num ? '<small class="imp-num">' + num + "</small>" : "") +
            (gabarito ? esc(letra) : "") + "</span>";
        }
      }
      return '<div class="imp-grade imp-grade-cruzada" style="--imp-cols:' + r.largura +
        ";--imp-rows:" + r.altura +
        '" role="img" aria-label="Grade de palavras cruzadas com ' + r.colocadas.length + ' palavras">' +
        celulas + "</div>";
    }
    function dicasHTML() {
      var bloco = function (titulo, lista) {
        if (!lista.length) return "";
        return '<div class="imp-dicas-bloco"><h3 class="imp-subtitulo">' + titulo + '</h3><ol class="imp-dicas">' +
          lista.map(function (c) {
            return '<li><b>' + c.numero + ".</b> " + esc(c.dicaExibida) +
              ' <span class="imp-letras">(' + c.palavra.length + " letras)</span></li>";
          }).join("") + "</ol></div>";
      };
      return '<div class="imp-dicas-grade">' + bloco("Horizontais", r.horizontais) +
        bloco("Verticais", r.verticais) + "</div>";
    }
    var fora = r.naoColocadas.length
      ? '<p class="imp-fora"><b>Não couberam nesta grade:</b> ' +
        r.naoColocadas.map(function (i) { return esc(i.termo); }).join(", ") +
        ". Toque em “Embaralhar de novo” para tentar outra montagem ou tire algum termo da lista.</p>"
      : "";
    var folhas = [folha(estado, { texto: "Palavras cruzadas", cor: "vermelho" }, true,
      gradeHTML(false) + dicasHTML() + fora, r.colocadas.length + " palavras na grade")];
    if (estado.gabarito) {
      var respostas = '<h3 class="imp-subtitulo">Respostas</h3><ol class="imp-dicas">' +
        r.colocadas.slice().sort(function (a, b) { return a.numero - b.numero; })
          .map(function (c) {
            return "<li><b>" + c.numero + " " + (c.dir === "h" ? "horizontal" : "vertical") +
              ":</b> " + esc(c.termo) + "</li>";
          }).join("") + "</ol>";
      folhas.push(folha(estado, { texto: "Gabarito", cor: "vermelho" }, false,
        gradeHTML(true) + respostas + fora, "Gabarito — folha do professor", "imp-folha-gabarito"));
    }
    return { html: folhas.join(""), resultado: r };
  }

  function folhasBingo(estado, itens) {
    var r = gerarBingo(itens, estado.qtdBingo, estado.seed);
    var folhas = r.cartelas.map(function (cartela) {
      var celulas = cartela.casas.map(function (casa) {
        return casa === null
          ? '<span class="imp-celula imp-bingo-casa imp-bingo-livre">LIVRE</span>'
          : '<span class="imp-celula imp-bingo-casa">' + esc(casa) + "</span>";
      }).join("");
      var corpo = '<div class="imp-grade imp-grade-bingo" style="--imp-cols:' + r.lado +
        '" role="img" aria-label="Cartela de bingo número ' + cartela.numero + '">' + celulas + "</div>" +
        '<p class="imp-instrucao">Ouça a dica, encontre o termo na cartela e marque. Quem completar uma linha, coluna ou diagonal grita <b>BINGO!</b></p>';
      return folha(estado, { texto: "Cartela " + cartela.numero, cor: "verde" }, true,
        corpo, "Cartela " + cartela.numero + " de " + r.cartelas.length);
    });
    if (estado.gabarito) {
      var chamada = '<h3 class="imp-subtitulo">Folha de chamada — sorteie e leia a dica</h3>' +
        '<p class="imp-instrucao">Recorte os papeizinhos ou sorteie os números. Leia a <b>dica</b> em voz alta; o termo ao lado é só para você conferir.</p>' +
        '<ol class="imp-chamada">' + r.chamada.map(function (item) {
          return '<li><span class="imp-quadradinho" aria-hidden="true"></span><span>' +
            (item.dica ? esc(item.dica) + ' <b class="imp-chamada-termo">(' + esc(item.termo) + ")</b>"
                       : "<b>" + esc(item.termo) + "</b>") + "</span></li>";
        }).join("") + "</ol>";
      folhas.push(folha(estado, { texto: "Chamada do bingo", cor: "verde" }, false,
        chamada, r.chamada.length + " termos para sortear", "imp-folha-gabarito"));
    }
    return { html: folhas.join(""), resultado: r };
  }

  function folhasFlash(estado, itens) {
    var r = gerarFlashcards(itens, estado.modoFlash, estado.seed);
    var POR_FOLHA = 8, folhas = [], i;
    function cartao(classe, rotulo, texto) {
      return '<div class="imp-cartao ' + classe + '"><small>' + esc(rotulo) +
        "</small><p>" + esc(texto) + "</p></div>";
    }
    function paginas(cartoes, selo, rodape, classeFolha) {
      var saida = [];
      for (var p = 0; p < cartoes.length; p += POR_FOLHA) {
        saida.push(folha(estado, selo, false,
          '<div class="imp-cartoes">' + cartoes.slice(p, p + POR_FOLHA).join("") + "</div>" +
          '<p class="imp-instrucao imp-recorte">Recorte nas linhas tracejadas.</p>',
          rodape, classeFolha || ""));
      }
      return saida;
    }
    if (r.modo === "memoria") {
      var cartas = r.cartas.map(function (c) {
        return cartao(c.tipo === "termo" ? "imp-cartao-termo" : "imp-cartao-dica",
          c.tipo === "termo" ? "Termo" : "Dica", c.texto);
      });
      folhas = folhas.concat(paginas(cartas, { texto: "Jogo da memória", cor: "amarelo" },
        r.pares.length + " pares para encontrar"));
      if (estado.gabarito) {
        var gab = '<h3 class="imp-subtitulo">Pares do jogo da memória</h3><ol class="imp-dicas">' +
          r.pares.map(function (p) {
            return "<li><b>" + esc(p.termo) + "</b> — " + esc(p.dica) + "</li>";
          }).join("") + "</ol>" +
          (r.fora.length ? '<p class="imp-fora"><b>Fora do jogo (sem dica):</b> ' +
            r.fora.map(function (f) { return esc(f.termo); }).join(", ") + "</p>" : "");
        folhas.push(folha(estado, { texto: "Gabarito", cor: "vermelho" }, false,
          gab, "Gabarito — folha do professor", "imp-folha-gabarito"));
      }
    } else {
      var frentes = r.pares.map(function (p, idx) {
        return cartao("imp-cartao-termo", "Cartão " + (idx + 1) + " · termo", p.termo);
      });
      folhas = folhas.concat(paginas(frentes, { texto: "Flashcards · frente", cor: "amarelo" },
        r.pares.length + " cartões"));
      if (estado.gabarito) {
        // verso espelhado na horizontal: imprimindo frente e verso na
        // mesma folha (borda longa), cada dica cai atrás do seu termo.
        var versos = [];
        for (i = 0; i < r.pares.length; i += POR_FOLHA) {
          var bloco = r.pares.slice(i, i + POR_FOLHA);
          var espelhado = [];
          for (var linha = 0; linha < bloco.length; linha += 2) {
            var par = bloco.slice(linha, linha + 2);
            if (par.length === 2) espelhado.push(par[1], par[0]); else espelhado.push(par[0]);
          }
          versos = versos.concat(espelhado.map(function (p) {
            var idx = r.pares.indexOf(p);
            return cartao("imp-cartao-dica", "Cartão " + (idx + 1) + " · dica",
              p.dica || "Sem dica cadastrada — complete na lista com “termo: dica”.");
          }));
        }
        folhas = folhas.concat(paginas(versos, { texto: "Flashcards · verso", cor: "rosa" },
          "Verso espelhado para imprimir atrás da frente", "imp-folha-gabarito"));
      }
    }
    return { html: folhas.join(""), resultado: r };
  }

  function montarFolhas(estado) {
    var parse = parseTermos(estado.texto);
    var prep = preparar(parse.itens, estado.tipo);
    var val = validar(prep.usados, estado.tipo,
      { modoFlash: estado.modoFlash, foraDoLimite: prep.foraDoLimite });
    if (parse.duplicados.length) {
      val.avisos.push("Termos repetidos removidos: " + parse.duplicados.join(", ") + ".");
    }
    parse.invalidos.forEach(function (inv) {
      val.avisos.push("Linha " + inv.linha + " ignorada (“" + inv.texto + "”): " + inv.motivo + ".");
    });
    if (val.erros.length) return { html: "", erros: val.erros, avisos: val.avisos, parse: parse };
    var gerador = { caca: folhasCaca, cruzadas: folhasCruzadas,
                    bingo: folhasBingo, flash: folhasFlash }[estado.tipo];
    var saida = gerador(estado, prep.usados);
    if (estado.tipo === "caca" && saida.resultado.naoColocadas.length) {
      val.avisos.push("Não couberam no caça-palavras: " +
        saida.resultado.naoColocadas.map(function (i) { return i.termo; }).join(", ") +
        ". Toque em “Embaralhar de novo” ou tire algum termo.");
    }
    if (estado.tipo === "cruzadas" && saida.resultado.naoColocadas.length) {
      val.avisos.push(saida.resultado.naoColocadas.length +
        " termo(s) não cruzaram com os outros e ficaram listados na folha.");
    }
    return { html: saida.html, erros: [], avisos: val.avisos, parse: parse, resultado: saida.resultado };
  }

  // ---------- tela ----------
  function view(query) {
    var estado = lerEstado();
    var tipoQuery = query && typeof query.get === "function" ? query.get("tipo") : null;
    if (tipoQuery && TIPOS.some(function (t) { return t.id === tipoQuery; })) estado.tipo = tipoQuery;
    var abas = TIPOS.map(function (t) {
      return '<button type="button" role="tab" class="imp-aba imp-aba-' + t.cor + '" data-imp-tipo="' +
        t.id + '" aria-selected="' + (estado.tipo === t.id) + '">' + esc(t.rotulo) + "</button>";
    }).join("");
    return '<div class="pq imp">' +
      '<div class="pq-cab pq-nao-imprime"><h1>Geradores <span class="pq-marcado">imprimíveis</span></h1>' +
      "<p>Cole os termos da sua revisão e gere caça-palavras, palavras cruzadas, bingo e flashcards " +
      "prontos para imprimir em A4 — com gabarito. Tudo no seu aparelho, sem enviar a lista para servidor nenhum.</p></div>" +

      '<section class="pq-painel imp-form pq-nao-imprime" aria-label="Montar a folha">' +
      '<div class="imp-abas" role="tablist" aria-label="Tipo de gerador">' + abas + "</div>" +

      '<div class="imp-form-grade">' +
      '<label class="imp-campo imp-campo-largo">Título da folha' +
      '<input class="pq-select" id="imp-titulo" type="text" maxlength="70" placeholder="Ex.: Revisão de Ciências" value="' +
      esc(estado.titulo) + '"></label>' +
      '<label class="imp-campo">Turma' +
      '<input class="pq-select" id="imp-turma" type="text" maxlength="30" placeholder="Ex.: 7º B" value="' +
      esc(estado.turma) + '"></label>' +
      "</div>" +

      '<label class="pq-rotulo" for="imp-texto">Termos da revisão — um por linha</label>' +
      '<textarea class="pq-textarea imp-textarea" id="imp-texto" rows="9" ' +
      'placeholder="Fotossíntese: processo em que a planta produz o próprio alimento&#10;Oxigênio: gás liberado pelas plantas&#10;Raiz - parte que absorve água do solo" ' +
      'aria-describedby="imp-formato">' + esc(estado.texto) + "</textarea>" +
      '<p class="imp-formato" id="imp-formato">Formato: <code>termo: dica</code> ou <code>termo - dica</code> ' +
      "(a dica é opcional, mas é ela que vira a pista nas cruzadas, no bingo e nos flashcards). " +
      "Termos com espaço ou acento funcionam — na grade entram só as letras.</p>" +

      '<div class="imp-opcoes">' +
      '<label class="imp-campo imp-opcao-bingo">Quantidade de cartelas (1 a 40)' +
      '<input class="pq-select" id="imp-qtd-bingo" type="number" min="1" max="40" step="1" value="' +
      estado.qtdBingo + '"></label>' +
      '<label class="imp-campo imp-opcao-flash">Modo dos flashcards' +
      '<select class="pq-select" id="imp-modo-flash">' +
      '<option value="frente-verso"' + (estado.modoFlash === "frente-verso" ? " selected" : "") +
      ">Frente e verso (termo / dica)</option>" +
      '<option value="memoria"' + (estado.modoFlash === "memoria" ? " selected" : "") +
      ">Jogo da memória (pares termo + dica)</option></select></label>" +
      '<label class="imp-check"><input type="checkbox" id="imp-gabarito"' +
      (estado.gabarito ? " checked" : "") + "> Incluir gabarito / folha do professor</label>" +
      "</div>" +

      '<div class="pq-acoes imp-acoes">' +
      '<button type="button" class="pq-btn pq-btn-amarelo" id="imp-exemplo">Usar exemplo</button>' +
      '<button type="button" class="pq-btn" id="imp-embaralhar">Embaralhar de novo</button>' +
      '<button type="button" class="pq-btn pq-btn-verde" id="imp-imprimir">Baixar / imprimir PDF</button>' +
      "</div>" +
      '<div class="imp-mensagens" id="imp-mensagens" aria-live="polite"></div>' +
      '<p class="imp-salvo">Sua última lista fica salva neste aparelho.</p>' +
      "</section>" +

      '<h2 class="imp-previa-titulo pq-nao-imprime">Prévia da folha</h2>' +
      '<section class="imp-previa" id="imp-previa" aria-label="Prévia das folhas imprimíveis"></section>' +
      "</div>";
  }

  function bind(query) {
    var raiz = document.querySelector(".imp");
    if (!raiz || raiz._impBound) return;
    raiz._impBound = true;
    var estado = lerEstado();
    var tipoQuery = query && typeof query.get === "function" ? query.get("tipo") : null;
    if (tipoQuery && TIPOS.some(function (t) { return t.id === tipoQuery; })) estado.tipo = tipoQuery;

    var $ = function (id) { return document.getElementById(id); };
    var tituloEl = $("imp-titulo"), turmaEl = $("imp-turma"), textoEl = $("imp-texto"),
        qtdEl = $("imp-qtd-bingo"), modoEl = $("imp-modo-flash"), gabEl = $("imp-gabarito"),
        previaEl = $("imp-previa"), mensagensEl = $("imp-mensagens"),
        imprimirEl = $("imp-imprimir");

    function sincronizarAbas() {
      raiz.querySelectorAll("[data-imp-tipo]").forEach(function (b) {
        b.setAttribute("aria-selected", String(b.getAttribute("data-imp-tipo") === estado.tipo));
      });
      raiz.classList.toggle("imp-mostrando-bingo", estado.tipo === "bingo");
      raiz.classList.toggle("imp-mostrando-flash", estado.tipo === "flash");
    }
    function render() {
      sincronizarAbas();
      var montado = montarFolhas(estado);
      var mensagens = montado.erros.map(function (e) {
        return '<p class="imp-msg imp-msg-erro">' + esc(e) + "</p>";
      }).concat(montado.avisos.map(function (a) {
        return '<p class="imp-msg imp-msg-aviso">' + esc(a) + "</p>";
      })).join("");
      mensagensEl.innerHTML = mensagens;
      previaEl.innerHTML = montado.html ||
        '<div class="pq-vazio imp-vazio"><b>Sua folha aparece aqui.</b><br>' +
        "Cole os termos da revisão — ou toque em “Usar exemplo” para ver funcionando em um toque.</div>";
      imprimirEl.disabled = !montado.html;
      salvarEstado(estado);
    }
    function lerCampos() {
      estado.titulo = tituloEl.value;
      estado.turma = turmaEl.value;
      estado.texto = textoEl.value;
      estado.qtdBingo = Math.max(1, Math.min(40, parseInt(qtdEl.value, 10) || 1));
      estado.modoFlash = modoEl.value;
      estado.gabarito = gabEl.checked;
    }
    [tituloEl, turmaEl, textoEl, qtdEl].forEach(function (el) {
      el.addEventListener("input", function () { lerCampos(); render(); });
    });
    [modoEl, gabEl].forEach(function (el) {
      el.addEventListener("change", function () { lerCampos(); render(); });
    });
    qtdEl.addEventListener("change", function () { qtdEl.value = estado.qtdBingo; });
    raiz.querySelectorAll("[data-imp-tipo]").forEach(function (b) {
      b.addEventListener("click", function () {
        estado.tipo = b.getAttribute("data-imp-tipo");
        render();
      });
    });
    $("imp-exemplo").addEventListener("click", function () {
      estado.texto = EXEMPLO.texto;
      if (!estado.titulo.trim()) estado.titulo = EXEMPLO.titulo;
      textoEl.value = estado.texto;
      tituloEl.value = estado.titulo;
      render();
      previaEl.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    $("imp-embaralhar").addEventListener("click", function () {
      estado.seed = Math.floor(Math.random() * 1000000000);
      render();
    });
    imprimirEl.addEventListener("click", function () {
      lerCampos(); render();
      if (imprimirEl.disabled) return;
      var tituloAntes = document.title;
      document.title = tituloFolha(estado);
      document.body.classList.add("pq-imprimindo");
      var limpa = function () {
        document.body.classList.remove("pq-imprimindo");
        document.title = tituloAntes;
        window.removeEventListener("afterprint", limpa);
      };
      window.addEventListener("afterprint", limpa);
      window.print();
      // rede de segurança longa (padrão do mapa da sala): nunca um
      // timeout curto, que fecharia a prévia com o diálogo aberto.
      setTimeout(limpa, 60000);
    });
    render();
  }

  window.PACK_VIEWS.imprimiveis = {
    view: view,
    bind: bind,
    _internos: {
      parseTermos: parseTermos,
      palavraGrade: palavraGrade,
      validar: validar,
      preparar: preparar,
      gerarCacaPalavras: gerarCacaPalavras,
      gerarCruzadas: gerarCruzadas,
      gerarBingo: gerarBingo,
      tamanhoBingo: tamanhoBingo,
      gerarFlashcards: gerarFlashcards,
      montarFolhas: montarFolhas,
      estadoPadrao: estadoPadrao,
      EXEMPLO: EXEMPLO,
      TIPOS: TIPOS
    }
  };
})();
