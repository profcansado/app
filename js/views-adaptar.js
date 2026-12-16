// App Professor Cansado — Adaptação prática sem IA (Frente 5).
// Botão "Adaptar" onde o professor já está (aula, texto da Biblioteca,
// atividade, dinâmica): abre um painel com 3 níveis — Apoio, Regular e
// Desafio — e gera uma folha adaptada a partir do conteúdo real da tela.
// Sem IA paga e sem promessa de adaptação individual por aluno/PEI: é
// formatação acessível + organização do próprio conteúdo (fonte maior,
// instruções em passos, menos itens, banco de palavras do texto) e um
// prompt guiado pronto para colar numa IA gratuita, se quiser ir além.
//
// Uso pelo coordenador (ligar nas telas):
//   PackAdaptar.botaoHTML(ctx)  -> HTML do botão (ctx fica em memória)
//   PackAdaptar.bindBotoes(root)-> liga os [data-adaptar] (delegação)
//   PackAdaptar.abrir(ctx)      -> abre o painel direto
// ctx = { titulo, materia, ano, tipo:"aula"|"texto"|"atividade"|"dinamica",
//         bncc?, objetivo?, texto?, secoes?:[{titulo,texto}],
//         itens?:[strings], adaptacaoExistente? }
(function () {
  "use strict";

  var GEMINI_URL = "https://gemini.google.com"; // mesmo destino do gerador de prompt (app.js)

  var NIVEIS = {
    apoio: {
      id: "apoio", rotulo: "Apoio", selo: "Nível Apoio",
      descricao: "Fonte maior, espaçamento amplo, instruções curtas numeradas, menos itens e banco de palavras.",
      fonte: "grande"
    },
    regular: {
      id: "regular", rotulo: "Regular", selo: "Nível Regular",
      descricao: "Versão limpa e legível do conteúdo, com tudo o que já estava na tela.",
      fonte: "normal"
    },
    desafio: {
      id: "desafio", rotulo: "Desafio", selo: "Nível Desafio",
      descricao: "Tudo do Regular, mais um desafio extra e uma pergunta de aprofundamento.",
      fonte: "normal"
    }
  };
  var ORDEM_NIVEIS = ["apoio", "regular", "desafio"];
  var TIPO_ROTULO = { aula: "Aula", texto: "Texto", atividade: "Atividade", dinamica: "Dinâmica" };

  // ---------- funções puras ----------
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>\"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function textoLimpo(s) {
    return String(s == null ? "" : s).replace(/\*\*/g, "").replace(/\s+/g, " ").trim();
  }
  function normalizarCtx(ctx) {
    ctx = ctx || {};
    var secoes = Array.isArray(ctx.secoes) ? ctx.secoes.filter(function (s) {
      return s && (textoLimpo(s.titulo) || textoLimpo(s.texto));
    }).map(function (s) {
      return { titulo: textoLimpo(s.titulo), texto: String(s.texto == null ? "" : s.texto).trim() };
    }) : [];
    var itens = Array.isArray(ctx.itens) ? ctx.itens.map(textoLimpo).filter(Boolean) : [];
    return {
      titulo: textoLimpo(ctx.titulo) || "Sem título",
      materia: textoLimpo(ctx.materia),
      ano: textoLimpo(ctx.ano),
      tipo: TIPO_ROTULO[ctx.tipo] ? ctx.tipo : "atividade",
      bncc: textoLimpo(ctx.bncc),
      objetivo: textoLimpo(ctx.objetivo),
      texto: String(ctx.texto == null ? "" : ctx.texto).trim(),
      secoes: secoes,
      itens: itens,
      adaptacaoExistente: textoLimpo(ctx.adaptacaoExistente)
    };
  }
  function nivelValido(nivel) { return NIVEIS[nivel] ? nivel : "apoio"; }

  // Objetivo em linguagem simples: tira a moldura de planejamento e fala
  // com o aluno ("você"), sem mudar o conteúdo.
  function objetivoSimples(objetivo) {
    var o = textoLimpo(objetivo);
    if (!o) return "";
    if (/^eu consigo/i.test(o)) return o.replace(/^eu consigo:?\s*/i, "Eu consigo ");
    o = o.replace(/^ao final d(a|esta) aula,?\s*/i, "")
         .replace(/^o aluno (deve|vai|irá|consegue|será capaz de)\s+/i, "")
         .replace(/^os alunos (devem|vão|irão|conseguem|serão capazes de)\s+/i, "")
         .replace(/\bo aluno\b/gi, "você").replace(/\bos alunos\b/gi, "vocês");
    return o.charAt(0).toUpperCase() + o.slice(1);
  }

  // Quebra um enunciado longo em passos curtos, só cortando nas junções que
  // já existem no texto (ponto, ponto e vírgula, "e depois", "em seguida").
  // Não inventa conteúdo: os pedaços são o próprio enunciado.
  function quebrarEnunciado(enunciado) {
    var t = textoLimpo(enunciado);
    if (!t) return [];
    if (t.length <= 90) return [t];
    var partes = t.split(/\s*;\s*|\s+(?:e depois|em seguida|depois disso|por fim),?\s+/i)
      .map(function (p) { return p.trim(); }).filter(Boolean);
    if (partes.length < 2) {
      partes = t.split(/\.\s+/).map(function (p) { return p.trim(); }).filter(Boolean);
    }
    if (partes.length < 2) return [t];
    return partes.map(function (p) {
      var s = p.charAt(0).toUpperCase() + p.slice(1);
      return /[.!?…:]$/.test(s) ? s : s + ".";
    });
  }

  var PARADAS = {};
  ("a o e de do da dos das em no na nos nas um uma uns umas que com por para pelo pela pelos pelas " +
   "se ao aos à às é são foi foram ser como mais muito já também quando onde quem qual quais isso " +
   "esse essa este esta esses essas estes estas seu sua seus suas meu minha nosso nossa ele ela eles elas " +
   "sobre entre depois antes durante cada todo toda todos todas outro outra outros outras mesmo mesma " +
   "assim então porque pois mas ou nem sem sob até desde contra através apenas ainda sempre nunca talvez " +
   "pode podem deve devem vai vão está estão estava eram tem têm tinha há anos ano dia dias vez vezes " +
   "parte forma maneira tipo coisa coisas algo alguém ninguém tudo nada nenhum nenhuma algum alguma alguns algumas")
    .split(" ").forEach(function (p) { PARADAS[p] = true; });

  function semAcento(s) {
    return s.normalize ? s.normalize("NFD").replace(/[\u0300-\u036f]/g, "") : s;
  }

  // Banco de palavras: termos-chave reais do próprio conteúdo — primeiro os
  // marcados em **negrito** no texto original, depois os substantivos que se
  // repetem. Nada é inventado: toda palavra saiu do ctx.
  function bancoPalavras(ctx, limite) {
    var c = normalizarCtx(ctx);
    limite = limite || 10;
    var bruto = [c.titulo, c.objetivo, c.texto]
      .concat(c.secoes.map(function (s) { return s.titulo + " " + s.texto; }))
      .concat(c.itens).join("\n");
    var vistos = {}, banco = [];
    function entra(palavra) {
      var p = textoLimpo(palavra).replace(/^[^A-Za-zÀ-ÖØ-öø-ÿ]+|[^A-Za-zÀ-ÖØ-öø-ÿ-]+$/g, "");
      if (p.length < 4) return;
      var chave = semAcento(p.toLowerCase());
      if (PARADAS[p.toLowerCase()] || vistos[chave]) return;
      vistos[chave] = true;
      banco.push(p);
    }
    var negritos = bruto.match(/\*\*([^*]{3,40})\*\*/g) || [];
    negritos.forEach(function (n) { if (banco.length < limite) entra(n.replace(/\*\*/g, "")); });
    if (banco.length < limite) {
      var contagem = {}, forma = {};
      (bruto.replace(/\*\*/g, " ").match(/[A-Za-zÀ-ÖØ-öø-ÿ][A-Za-zÀ-ÖØ-öø-ÿ-]{4,}/g) || [])
        .forEach(function (w) {
          var chave = semAcento(w.toLowerCase());
          if (PARADAS[w.toLowerCase()]) return;
          contagem[chave] = (contagem[chave] || 0) + 1;
          if (!forma[chave]) forma[chave] = w;
        });
      Object.keys(contagem)
        .filter(function (k) { return contagem[k] >= 2; })
        .sort(function (a, b) { return contagem[b] - contagem[a]; })
        .forEach(function (k) { if (banco.length < limite) entra(forma[k]); });
    }
    return banco.slice(0, limite);
  }

  // Itens da folha por nível. Apoio: subconjunto inicial (metade, arredondando
  // para cima; nunca menos de 1). Desafio: todos + extra de aprofundamento
  // ancorado no título/objetivo reais.
  function selecionarItens(ctx, nivel) {
    var c = normalizarCtx(ctx);
    nivel = nivelValido(nivel);
    var itens = c.itens.slice();
    if (nivel === "apoio" && itens.length > 1) {
      itens = itens.slice(0, Math.max(1, Math.ceil(itens.length / 2)));
    }
    var extra = null;
    if (nivel === "desafio") {
      extra = {
        desafio: "Desafio extra: pegue o tema “" + c.titulo + "” e crie um exemplo novo, diferente dos que apareceram aqui. Explique por que o seu exemplo funciona.",
        aprofundamento: "Para aprofundar: o que mudaria se uma parte importante de “" + c.titulo + "” fosse diferente? Justifique com o que você aprendeu" +
          (c.objetivo ? " — lembre do objetivo: " + objetivoSimples(c.objetivo).replace(/\.$/, "").toLowerCase() : "") + "."
      };
    }
    return { itens: itens, totalOriginal: c.itens.length, extra: extra };
  }

  function instrucoes(ctx, nivel) {
    var c = normalizarCtx(ctx);
    nivel = nivelValido(nivel);
    var temTexto = !!(c.texto || c.secoes.length);
    var temItens = c.itens.length > 0;
    var passos = [];
    if (nivel === "apoio") {
      if (temTexto) passos.push("Leia o texto com calma. Pode reler quantas vezes precisar.");
      if (temItens) passos.push("Responda uma questão de cada vez, na ordem.");
      passos.push("Use o banco de palavras quando travar numa palavra.");
      passos.push("No fim, confira a lista “Para lembrar” e marque o que você já fez.");
    } else if (nivel === "desafio") {
      if (temTexto) passos.push("Leia o texto e sublinhe as ideias principais.");
      if (temItens) passos.push("Responda todas as questões, justificando com o conteúdo.");
      passos.push("Depois, faça o desafio extra e a pergunta de aprofundamento.");
    } else {
      if (temTexto) passos.push("Leia o texto com atenção.");
      if (temItens) passos.push("Responda às questões na ordem, com suas palavras.");
      if (!temTexto && !temItens) passos.push("Siga as orientações do professor durante a aula.");
    }
    return passos;
  }

  // Modelo da folha (puro, testável): tudo que a prévia/impressão mostra.
  function gerarFolha(ctx, nivel) {
    var c = normalizarCtx(ctx);
    nivel = nivelValido(nivel);
    var sel = selecionarItens(c, nivel);
    var banco = nivel === "apoio" ? bancoPalavras(c, 10) : [];
    return {
      nivel: nivel,
      selo: NIVEIS[nivel].selo,
      fonte: NIVEIS[nivel].fonte,
      titulo: c.titulo,
      meta: [c.materia, c.ano].filter(Boolean).join(" · "),
      bncc: c.bncc,
      objetivo: objetivoSimples(c.objetivo),
      instrucoes: instrucoes(c, nivel),
      texto: c.texto,
      secoes: c.secoes,
      itens: sel.itens.map(function (item) {
        return { enunciado: item, passos: nivel === "apoio" ? quebrarEnunciado(item) : [item] };
      }),
      totalOriginal: sel.totalOriginal,
      bancoPalavras: banco,
      extra: sel.extra,
      linhasResposta: nivel === "apoio" ? 3 : 2,
      checklist: nivel === "apoio" ? [
        "Li o texto (ou ouvi a leitura) com calma",
        sel.itens.length ? "Respondi às questões na ordem" : "Participei da atividade",
        "Usei o banco de palavras quando precisei",
        "Reli minhas respostas antes de entregar"
      ] : []
    };
  }

  function paragrafos(texto) {
    return String(texto || "").split(/\n\s*\n/).map(function (p) { return p.trim(); }).filter(Boolean);
  }

  function folhaHTML(ctx, nivel) {
    var f = gerarFolha(ctx, nivel);
    var linhas = "";
    for (var i = 0; i < f.linhasResposta; i++) linhas += '<span class="adp-linha"></span>';
    var corpo = "";
    if (f.secoes.length) {
      corpo = f.secoes.map(function (s) {
        return '<section class="adp-secao">' +
          (s.titulo ? "<h3>" + esc(s.titulo) + "</h3>" : "") +
          paragrafos(s.texto).map(function (p) { return "<p>" + esc(textoLimpo(p)) + "</p>"; }).join("") +
          "</section>";
      }).join("");
    } else if (f.texto) {
      corpo = '<div class="adp-texto">' +
        paragrafos(f.texto).map(function (p) { return "<p>" + esc(textoLimpo(p)) + "</p>"; }).join("") +
        "</div>";
    }
    return '<article class="adp-folha adp-folha--' + f.nivel + '" aria-label="Folha adaptada: ' + esc(f.titulo) + '">' +
      '<header class="adp-folha-topo">' +
        '<div class="adp-marca">Folha adaptada' + (f.meta ? "<small>" + esc(f.meta) + "</small>" : "") + "</div>" +
        '<span class="adp-selo adp-selo--' + f.nivel + '">' + esc(f.selo) + "</span>" +
      "</header>" +
      '<div class="adp-nome"><span>Nome:</span><span>Turma:</span><span>Data:</span></div>' +
      "<h2>" + esc(f.titulo) + "</h2>" +
      (f.bncc ? '<p class="adp-bncc">BNCC: ' + esc(f.bncc) + "</p>" : "") +
      (f.objetivo ? '<div class="adp-objetivo"><b>Hoje você vai aprender</b><p>' + esc(f.objetivo) + "</p></div>" : "") +
      '<div class="adp-instrucoes"><h3>Como fazer</h3><ol>' +
        f.instrucoes.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ol></div>" +
      corpo +
      (f.bancoPalavras.length
        ? '<div class="adp-banco"><h3>Banco de palavras</h3><p class="adp-banco-sub">Palavras importantes deste conteúdo — use para responder.</p><ul>' +
          f.bancoPalavras.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul></div>"
        : "") +
      (f.itens.length
        ? '<div class="adp-itens"><h3>Agora é com você</h3>' +
          (f.nivel === "apoio" && f.totalOriginal > f.itens.length
            ? '<p class="adp-itens-sub">Comece por estas ' + f.itens.length + " — o restante fica para depois, se sobrar tempo.</p>" : "") +
          "<ol>" + f.itens.map(function (item) {
            var enunciado = item.passos.length > 1
              ? '<span class="adp-passos">' + item.passos.map(function (p, j) {
                  return '<span class="adp-passo"><b>' + (j + 1) + ".</b> " + esc(p) + "</span>";
                }).join("") + "</span>"
              : esc(item.enunciado);
            return "<li><p>" + enunciado + '</p><div class="adp-linhas">' + linhas + "</div></li>";
          }).join("") + "</ol></div>"
        : "") +
      (f.extra
        ? '<div class="adp-extra"><h3>Desafio</h3><p>' + esc(f.extra.desafio) + '</p><div class="adp-linhas">' + linhas + "</div>" +
          "<p>" + esc(f.extra.aprofundamento) + '</p><div class="adp-linhas">' + linhas + "</div></div>"
        : "") +
      (f.checklist.length
        ? '<div class="adp-lembrar"><h3>Para lembrar</h3><ul>' +
          f.checklist.map(function (item) { return "<li>☐ " + esc(item) + "</li>"; }).join("") + "</ul></div>"
        : "") +
      '<footer class="adp-rodape"><span>Folha adaptada a partir do conteúdo da aula.</span><span>' + esc(f.selo) + "</span></footer>" +
    "</article>";
  }

  function folhaTexto(ctx, nivel) {
    var f = gerarFolha(ctx, nivel);
    var out = [f.titulo.toUpperCase(), f.selo + (f.meta ? " · " + f.meta : "")];
    if (f.bncc) out.push("BNCC: " + f.bncc);
    if (f.objetivo) out.push("", "HOJE VOCÊ VAI APRENDER", f.objetivo);
    out.push("", "COMO FAZER");
    f.instrucoes.forEach(function (p, i) { out.push((i + 1) + ". " + p); });
    f.secoes.forEach(function (s) {
      out.push("");
      if (s.titulo) out.push(s.titulo.toUpperCase());
      paragrafos(s.texto).forEach(function (p) { out.push(textoLimpo(p)); });
    });
    if (!f.secoes.length && f.texto) {
      out.push("");
      paragrafos(f.texto).forEach(function (p) { out.push(textoLimpo(p)); });
    }
    if (f.bancoPalavras.length) out.push("", "BANCO DE PALAVRAS", f.bancoPalavras.join(" · "));
    if (f.itens.length) {
      out.push("", "AGORA É COM VOCÊ");
      f.itens.forEach(function (item, i) {
        out.push((i + 1) + ". " + item.passos.join(" "));
        for (var j = 0; j < f.linhasResposta; j++) out.push("________________________________________");
      });
    }
    if (f.extra) out.push("", "DESAFIO", f.extra.desafio, "", f.extra.aprofundamento);
    if (f.checklist.length) {
      out.push("", "PARA LEMBRAR");
      f.checklist.forEach(function (item) { out.push("☐ " + item); });
    }
    return out.join("\n");
  }

  // Prompt guiado: contexto real + nível + pedidos concretos. Para colar
  // numa IA gratuita e revisar — a revisão continua sendo do professor.
  function gerarPrompt(ctx, nivel) {
    var c = normalizarCtx(ctx);
    nivel = nivelValido(nivel);
    var pedidos = {
      apoio: [
        "Reescreva as instruções em passos curtos e numerados, um comando por vez, em linguagem simples.",
        "Reduza a quantidade de questões pela metade, mantendo as mais importantes, e deixe linhas pautadas para responder.",
        "Monte um banco de palavras com os termos-chave do conteúdo e uma frase curta explicando cada um.",
        "Use frases curtas, fonte grande e espaçamento amplo na formatação da folha A4.",
        "Acrescente uma caixinha \"Para lembrar\" com um checklist do que o aluno precisa fazer."
      ],
      regular: [
        "Organize o conteúdo numa folha A4 limpa e legível: título, objetivo em uma frase, instruções numeradas e as questões na ordem.",
        "Mantenha todas as questões, com espaço pautado para responder.",
        "Use linguagem simples e direta, sem mudar o conteúdo."
      ],
      desafio: [
        "Mantenha o conteúdo completo e todas as questões, com espaço pautado para responder.",
        "Acrescente um desafio extra que peça um exemplo novo, diferente dos do texto.",
        "Acrescente uma pergunta de aprofundamento que peça justificativa com base no conteúdo.",
        "Formate como folha A4 limpa e legível."
      ]
    }[nivel];
    var conteudo = [];
    if (c.texto) conteudo.push("Texto:\n" + c.texto.slice(0, 2500));
    c.secoes.forEach(function (s) {
      conteudo.push((s.titulo ? s.titulo + ":\n" : "") + String(s.texto || "").slice(0, 1200));
    });
    if (c.itens.length) {
      conteudo.push("Questões/atividade:\n" + c.itens.map(function (item, i) { return (i + 1) + ". " + item; }).join("\n"));
    }
    if (c.adaptacaoExistente) conteudo.push("Adaptação já sugerida no acervo: " + c.adaptacaoExistente);
    return [
      "Você é um professor experiente no Brasil e vai me ajudar a adaptar um material que já tenho, para uma turma com alunos em ritmos diferentes.",
      "",
      "Material: " + c.titulo + " (" + TIPO_ROTULO[c.tipo] + (c.materia ? " de " + c.materia : "") + (c.ano ? ", " + c.ano : "") + ")",
      c.objetivo ? "Objetivo: " + c.objetivo : null,
      c.bncc ? "Habilidade BNCC: " + c.bncc + " (não invente nem troque o código)" : "Não invente códigos da BNCC.",
      "",
      "Nível de adaptação: " + NIVEIS[nivel].rotulo + " — " + NIVEIS[nivel].descricao,
      "Pedidos:",
      pedidos.map(function (p, i) { return (i + 1) + ". " + p; }).join("\n"),
      conteudo.length ? "\nConteúdo original:\n" + conteudo.join("\n\n") : null,
      "",
      "Entregue só a folha adaptada, pronta para imprimir em A4, sem comentários extras. Não invente conteúdo novo além do desafio pedido; se algo do original estiver faltando, avise no fim em uma linha."
    ].filter(function (x) { return x != null; }).join("\n");
  }

  // ---------- registro de ctx (botão referencia por id, nunca serializa) ----------
  var registro = {};
  var proximoId = 1;
  function registrar(ctx) {
    var id = "adp" + (proximoId++);
    registro[id] = normalizarCtx(ctx);
    return id;
  }

  function botaoHTML(ctx, opts) {
    opts = opts || {};
    var id = registrar(ctx);
    var rotulo = textoLimpo(opts.rotulo) || "Adaptar";
    var classe = "pq-btn pq-btn-adaptar" + (opts.pequeno ? " pq-btn-sm" : "") +
      (opts.classe ? " " + textoLimpo(opts.classe) : "");
    return '<button type="button" class="' + esc(classe) + '" data-adaptar="' + id +
      '" aria-haspopup="dialog" title="Gerar folha adaptada (Apoio, Regular ou Desafio)">' +
      '<span aria-hidden="true">✎</span> ' + esc(rotulo) + "</button>";
  }

  // ---------- painel (modal) ----------
  var painelAtual = null; // { overlay, ctx, nivel, focoAnterior }

  function toast(msg) {
    if (typeof document === "undefined") return;
    var t = document.querySelector(".adp-toast");
    if (!t) {
      t = document.createElement("div");
      t.className = "adp-toast";
      t.setAttribute("role", "status");
      t.setAttribute("aria-live", "polite");
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._h);
    t._h = setTimeout(function () { t.classList.remove("show"); }, 2600);
  }
  function copiar(texto, msg) {
    function pronto() { toast(msg); }
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = texto;
      ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); pronto(); }
      catch (e) { toast("Não consegui copiar — selecione o texto manualmente."); }
      document.body.removeChild(ta);
    }
    if (typeof navigator !== "undefined" && navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(texto).then(pronto).catch(fallback);
    } else fallback();
  }

  function fechar() {
    if (!painelAtual) return;
    var p = painelAtual;
    painelAtual = null;
    document.removeEventListener("keydown", aoTeclar, true);
    if (p.overlay.parentNode) p.overlay.parentNode.removeChild(p.overlay);
    document.body.classList.remove("adp-aberto");
    if (p.focoAnterior && p.focoAnterior.focus) p.focoAnterior.focus();
  }
  function aoTeclar(e) {
    if (!painelAtual) return;
    if (e.key === "Escape") { e.preventDefault(); fechar(); return; }
    if (e.key === "Tab") {
      var focaveis = painelAtual.overlay.querySelectorAll(
        'button, a[href], input, [tabindex]:not([tabindex="-1"])');
      if (!focaveis.length) return;
      var primeiro = focaveis[0], ultimo = focaveis[focaveis.length - 1];
      if (e.shiftKey && document.activeElement === primeiro) { e.preventDefault(); ultimo.focus(); }
      else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primeiro.focus(); }
    }
  }

  function imprimir(ctx, nivel) {
    // Mesmo padrão do mapa da sala: folha própria num contêiner de impressão,
    // body.pq-imprimindo + window.print() + afterprint limpa.
    var alvo = document.getElementById("pq-adaptar-impressao");
    if (!alvo) {
      alvo = document.createElement("div");
      alvo.id = "pq-adaptar-impressao";
      document.body.appendChild(alvo);
    }
    alvo.innerHTML = folhaHTML(ctx, nivel);
    var tituloAntes = document.title;
    document.title = gerarFolha(ctx, nivel).titulo;
    document.body.classList.add("pq-imprimindo");
    document.body.classList.add("pq-imprimindo-adaptar");
    var limpa = function () {
      document.body.classList.remove("pq-imprimindo");
      document.body.classList.remove("pq-imprimindo-adaptar");
      document.title = tituloAntes;
      window.removeEventListener("afterprint", limpa);
    };
    window.addEventListener("afterprint", limpa);
    window.print();
    setTimeout(limpa, 60000);
  }

  function abrir(ctx, nivelInicial) {
    if (typeof document === "undefined") return;
    var c = normalizarCtx(ctx);
    fechar();
    var nivel = nivelValido(nivelInicial || "apoio");
    var overlay = document.createElement("div");
    overlay.className = "adp-overlay";
    overlay.innerHTML =
      '<div class="adp-painel pq" role="dialog" aria-modal="true" aria-labelledby="adp-titulo">' +
        '<header class="adp-cab">' +
          '<div><p class="adp-kicker">Adaptar · ' + esc(TIPO_ROTULO[c.tipo]) + (c.materia ? " de " + esc(c.materia) : "") + (c.ano ? " · " + esc(c.ano) : "") + "</p>" +
          '<h2 id="adp-titulo">' + esc(c.titulo) + "</h2>" +
          '<p class="adp-sub">Escolha o nível e a folha sai pronta para imprimir — a partir do conteúdo que já está aqui, sem custo.</p></div>' +
          '<button type="button" class="adp-fechar" data-adp-fechar aria-label="Fechar adaptação">✕</button>' +
        "</header>" +
        '<div class="adp-niveis" role="radiogroup" aria-label="Nível de adaptação">' +
          ORDEM_NIVEIS.map(function (n) {
            return '<button type="button" class="adp-nivel adp-nivel--' + n + '" role="radio" data-adp-nivel="' + n + '">' +
              "<b>" + NIVEIS[n].rotulo + "</b><small>" + esc(NIVEIS[n].descricao) + "</small></button>";
          }).join("") +
        "</div>" +
        (c.adaptacaoExistente
          ? '<section class="adp-acervo" aria-label="Adaptação sugerida do acervo"><h3>Adaptação sugerida do acervo</h3><p>' +
            esc(c.adaptacaoExistente) + "</p></section>"
          : "") +
        '<div class="adp-previa" data-adp-previa></div>' +
        '<div class="adp-acoes">' +
          '<button type="button" class="pq-btn pq-btn-verde" data-adp-imprimir>Imprimir / baixar PDF</button>' +
          '<button type="button" class="pq-btn" data-adp-copiar>Copiar texto adaptado</button>' +
        "</div>" +
        '<section class="adp-prompt" aria-label="Prompt para IA gratuita">' +
          "<h3>Quer ir além?</h3>" +
          "<p>Para ir além, copie o prompt pronto, cole numa IA gratuita e revise antes de usar. O prompt já leva o conteúdo e o nível escolhido.</p>" +
          '<div class="adp-acoes">' +
            '<button type="button" class="pq-btn pq-btn-amarelo" data-adp-prompt>⧉ Copiar prompt para IA gratuita</button>' +
            '<a class="pq-btn pq-btn-azul" href="' + GEMINI_URL + '" target="_blank" rel="noopener">Abrir Gemini gratuito ↗</a>' +
          "</div>" +
        "</section>" +
        '<p class="adp-nota">Isto organiza o material em níveis para a turma — não é adaptação individual por aluno nem substitui o PEI ou a orientação da equipe da escola. Quem conhece a turma é você: confira a folha antes de entregar.</p>' +
      "</div>";
    document.body.appendChild(overlay);
    document.body.classList.add("adp-aberto");
    painelAtual = { overlay: overlay, ctx: c, nivel: nivel, focoAnterior: document.activeElement };

    var previa = overlay.querySelector("[data-adp-previa]");
    function render() {
      painelAtual.nivel = nivel;
      overlay.querySelectorAll("[data-adp-nivel]").forEach(function (b) {
        var ativo = b.getAttribute("data-adp-nivel") === nivel;
        b.classList.toggle("ativo", ativo);
        b.setAttribute("aria-checked", ativo ? "true" : "false");
      });
      previa.innerHTML = folhaHTML(c, nivel);
    }
    overlay.querySelectorAll("[data-adp-nivel]").forEach(function (b) {
      b.addEventListener("click", function () { nivel = b.getAttribute("data-adp-nivel"); render(); });
    });
    overlay.querySelector("[data-adp-fechar]").addEventListener("click", fechar);
    overlay.addEventListener("mousedown", function (e) { if (e.target === overlay) fechar(); });
    overlay.querySelector("[data-adp-imprimir]").addEventListener("click", function () { imprimir(c, nivel); });
    overlay.querySelector("[data-adp-copiar]").addEventListener("click", function () {
      copiar(folhaTexto(c, nivel), "Texto adaptado copiado! ✓");
    });
    overlay.querySelector("[data-adp-prompt]").addEventListener("click", function () {
      copiar(gerarPrompt(c, nivel), "Prompt copiado! Cole no Gemini gratuito e revise. ✓");
    });
    document.addEventListener("keydown", aoTeclar, true);
    render();
    var fecharBtn = overlay.querySelector("[data-adp-fechar]");
    if (fecharBtn) fecharBtn.focus();
  }

  // Delegação: um listener por raiz liga botões presentes e futuros
  // (a SPA re-renderiza as telas; o botão novo já nasce ligado).
  var raizesLigadas = typeof WeakSet !== "undefined" ? new WeakSet() : null;
  function bindBotoes(root) {
    if (typeof document === "undefined") return;
    var raiz = root || document;
    if (raizesLigadas) {
      if (raizesLigadas.has(raiz)) return;
      raizesLigadas.add(raiz);
    } else if (raiz._adpLigado) return;
    else raiz._adpLigado = true;
    raiz.addEventListener("click", function (e) {
      var btn = e.target && e.target.closest ? e.target.closest("[data-adaptar]") : null;
      if (!btn || (raiz !== document && !raiz.contains(btn))) return;
      var ctx = registro[btn.getAttribute("data-adaptar")];
      if (ctx) abrir(ctx);
    });
  }

  var api = {
    botaoHTML: botaoHTML,
    bindBotoes: bindBotoes,
    abrir: abrir,
    fechar: fechar,
    _internos: {
      NIVEIS: NIVEIS, ORDEM_NIVEIS: ORDEM_NIVEIS, GEMINI_URL: GEMINI_URL,
      esc: esc, normalizarCtx: normalizarCtx, objetivoSimples: objetivoSimples,
      quebrarEnunciado: quebrarEnunciado, bancoPalavras: bancoPalavras,
      selecionarItens: selecionarItens, instrucoes: instrucoes,
      gerarFolha: gerarFolha, folhaHTML: folhaHTML, folhaTexto: folhaTexto,
      gerarPrompt: gerarPrompt, registrar: registrar, registro: registro
    }
  };
  if (typeof window !== "undefined") window.PackAdaptar = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})();
