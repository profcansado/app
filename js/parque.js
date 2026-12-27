// App Professor Cansado — o parque dentro do app
// Home "Hoje na sua sala", Terra das Dinâmicas, Biblioteca Viva (textos A4)
// e Ferramentas da Sala. Módulo isolado: não toca em auth, dados nem busca;
// só usa as rotas existentes (#/busca, #/materias, #/enem...).
(function () {
  "use strict";
  window.PACK_PARQUE = window.PACK_PARQUE || {};
  const P = window.PACK_PARQUE;
  P.dinamicas = P.dinamicas || [];
  P.textos = P.textos || [];
  // Ampliação de conteúdo (2026-12-14): metadados de matéria/BNCC das
  // dinâmicas e gabarito/adaptação/anos/tema dos textos antigos vivem
  // em arquivos conteudo-*.js e são fundidos aqui, sem mudar o visual.
  const C = window.PACK_CONTEUDO || {};
  if (C.dinamicasMeta) P.dinamicas.forEach(d => {
    const m = C.dinamicasMeta[d.id];
    if (m) { d.materias = d.materias || m.materias; d.bncc = d.bncc || m.bncc; d.anos = d.anos || m.anos; }
  });
  if (C.textosExtra) P.textos.forEach(t => {
    const x = C.textosExtra[t.id];
    if (x) { t.anos = t.anos || x.anos; t.tema = t.tema || x.tema; t.gabarito = t.gabarito || x.gabarito; t.adaptacao = t.adaptacao || x.adaptacao; }
  });
  // Pergunta final + criação no verso (2026-12-15, pedido de Igor).
  if (C.textosPerguntas) P.textos.forEach(t => {
    const x = C.textosPerguntas[t.id];
    if (x) { t.pergunta = t.pergunta || x.pergunta; t.agora = t.agora || x.agora; }
  });

  const SITUACOES = [
    ["agitada", "Turma agitada"],
    ["sobrou-tempo", "Sobraram 10 minutos"],
    ["sem-material", "Sem material nenhum"],
    ["sexta-ultima", "Sexta, última aula"],
    ["terminou-antes", "Aluno terminou antes"],
    ["comeco-aula", "Começo de aula"],
    ["pos-recreio", "Pós-recreio"],
    ["turma-quieta", "Turma quieta demais"]
  ];
  const ETAPA = { fi: "Fundamental I", fii: "Fundamental II", em: "Ensino Médio" };
  const OBJETIVO = {
    abertura: "Abertura", revisao: "Revisão", foco: "Foco", energia: "Energia",
    colaboracao: "Colaboração", avaliacao: "Avaliação", fechamento: "Fechamento",
    criatividade: "Criatividade"
  };
  const TIPO = { poesia: "Poesia", texto: "Texto", fabula: "Fábula", cronica: "Crônica", conto: "Conto", romance: "Romance", divulgacao: "Divulgação" };
  const ENERGIA = { baixa: "energia baixa", media: "energia média", alta: "energia alta" };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, c =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  function toast(msg) {
    let t = document.querySelector(".toast");
    if (!t) {
      t = document.createElement("div"); t.className = "toast";
      t.setAttribute("role", "status"); t.setAttribute("aria-live", "polite");
      document.body.appendChild(t);
    }
    t.textContent = msg; t.classList.add("show");
    clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 2400);
  }
  function copyText(text, msg) {
    const done = () => toast(msg || "Copiado! Cole onde quiser. ✓");
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
    } else fallbackCopy(text, done);
  }
  function fallbackCopy(text, done) {
    const ta = document.createElement("textarea");
    ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); done(); }
    catch (e) { toast("Não consegui copiar — selecione o texto manualmente."); }
    document.body.removeChild(ta);
  }
  // Determinístico por data: a ideia do dia é a mesma o dia inteiro.
  function indiceDoDia(total, deslocamento) {
    if (!total) return 0;
    const hoje = new Date();
    const chave = hoje.getFullYear() * 372 + (hoje.getMonth() + 1) * 31 + hoje.getDate() + (deslocamento || 0) * 7919;
    return Math.abs(chave) % total;
  }
  function saudacao() {
    const h = new Date().getHours();
    if (h < 6) return "Madrugada de professor";
    if (h < 12) return "Bom dia, professor(a)";
    if (h < 18) return "Boa tarde, professor(a)";
    return "Boa noite, professor(a)";
  }
  // Comparativo do medidor de decibéis — mesma escala do blog
  // (valores típicos em dBA, CDC/NIOSH e OMS).
  const DB_COMPARATIVOS = [
    [35, "Isso é o barulho de um sussurro a 1 metro. Silêncio de prova — momento raro, registrem."],
    [45, "Isso é o barulho de uma biblioteca. Dá para ouvir a página virando."],
    [55, "Isso é o barulho de uma chuva moderada lá fora. Clima de concentração."],
    [63, "Isso é o barulho de uma conversa normal, de pertinho. Uma conversa por vez e funciona."],
    [68, "Isso é o barulho de uma conversa animada, com risadas. A energia subiu — segurem as rédeas."],
    [73, "A turma está competindo com um aspirador de pó ligado. Spoiler: ninguém ganha essa disputa."],
    [78, "Isso é o barulho de um restaurante lotado na hora do almoço. Cadê o garçom dessa sala?"],
    [88, "Isso é o barulho do trânsito pesado — ou de um secador de cabelo no máximo. Para falar, só gritando."],
    [95, "Isso é o barulho de um cortador de grama — ou de uma motocicleta passando. A aula virou obra."],
    [105, "Isso é o barulho de um show — ou do trem do metrô chegando. E ninguém pagou ingresso."],
    [Infinity, "Isso é barulho de obra pesada. Socorro, tímpanos — hora de baixar o volume."]
  ];
  function comparativoDb(db) {
    const i = DB_COMPARATIVOS.findIndex(c => db < c[0]);
    return { indice: i, frase: DB_COMPARATIVOS[i][1] };
  }
  function dinamicaPorId(id) { return P.dinamicas.find(d => d.id === id); }
  function textoPorId(id) { return P.textos.find(t => t.id === id); }

  function norm(s){return String(s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");}
  const reduzMovimento=()=>window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // ---- memória do parque (neste aparelho): favoritos + recentes ----
  const LS_PQ_FAV="pq-favoritos", LS_PQ_REC="pq-recentes", LS_PQ_PACOTE="pq-ultimo-pacote";
  function lsGet(k){try{const v=JSON.parse(localStorage.getItem(k)||"[]");return Array.isArray(v)?v:[];}catch(e){return[];}}
  function lsSet(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
  function ehFav(tipo,id){return lsGet(LS_PQ_FAV).some(x=>x.tipo===tipo&&x.id===id);}
  function alternaFav(tipo,id){
    let l=lsGet(LS_PQ_FAV); const tinha=l.some(x=>x.tipo===tipo&&x.id===id);
    l=tinha?l.filter(x=>!(x.tipo===tipo&&x.id===id)):[{tipo,id,at:Date.now()}].concat(l).slice(0,40);
    lsSet(LS_PQ_FAV,l); return !tinha;
  }
  function registraRecente(tipo,id){
    let l=lsGet(LS_PQ_REC).filter(x=>!(x.tipo===tipo&&x.id===id));
    l.unshift({tipo,id,at:Date.now()}); lsSet(LS_PQ_REC,l.slice(0,8));
  }
  function btnFav(tipo,id){
    const on=ehFav(tipo,id);
    return `<button class="pq-btn pq-btn-sm pq-fav${on?" pq-fav-on":""}" data-pq-fav="${tipo}:${esc(id)}" aria-pressed="${on}" aria-label="${on?"Remover dos favoritos":"Salvar nos favoritos"}">${on?"♥ Salvo":"♡ Salvar"}</button>`;
  }
  function bindFavs(raiz){
    (raiz||document).querySelectorAll("[data-pq-fav]").forEach(b=>{
      if(b._pqFav) return; b._pqFav=true;
      b.addEventListener("click",()=>{
        const i=b.getAttribute("data-pq-fav").indexOf(":");
        const tipo=b.getAttribute("data-pq-fav").slice(0,i), id=b.getAttribute("data-pq-fav").slice(i+1);
        const on=alternaFav(tipo,id);
        document.querySelectorAll(`[data-pq-fav="${tipo}:${id}"]`).forEach(x=>{
          x.classList.toggle("pq-fav-on",on); x.setAttribute("aria-pressed",on);
          x.textContent=on?"♥ Salvo":"♡ Salvar";
          x.classList.remove("pop"); void x.offsetWidth; x.classList.add("pop");
        });
        if(window.AppPC) AppPC.vibrar(10);
        toast(on?"Salvo nos seus favoritos. ♥":"Removido dos favoritos.");
      });
    });
  }
  // ---- busca unificada do parque (dinâmicas + textos), ranqueada ----
  function pontua(termos,campos){
    let pts=0;
    for(const w of termos){
      let achou=false;
      // termo curto (sigla de estado, ex. RS/MG) só casa palavra inteira
      const casa=txt=>w.length<=3
        ? new RegExp("(^|[^a-z0-9])"+w+"([^a-z0-9]|$)").test(norm(txt))
        : raiz(norm(txt)).indexOf(w)!==-1;
      campos.forEach(([txt,peso])=>{ if(casa(txt)){pts+=peso;achou=true;} });
      if(!achou) return -1;
    }
    return pts;
  }
  function raiz(w){return w.length<=3?w:w.replace(/oes$/,"ao").replace(/es$/,"").replace(/s$/,"");}
  function buscarParque(q){
    const termos=norm(q).split(/\s+/).filter(w=>w.length>=2).map(raiz);
    if(!termos.length) return {dinamicas:[],textos:[],sequencias:[],gestao:[],colecoes:[]};
    const sitRotulo=id=>(SITUACOES.find(x=>x[0]===id)||[])[1]||"";
    const dinamicas=P.dinamicas.map(d=>({d,pts:pontua(termos,[
      [d.titulo,10],[d.busca,6],[OBJETIVO[d.objetivo]||"",5],
      [(d.situacoes||[]).map(sitRotulo).join(" "),5],[(d.materias||[]).join(" "),6],[(d.bncc||[]).join(" "),8],[d.resumo,3],[d.materiais,2]
    ])})).filter(x=>x.pts>=0).sort((a,b)=>b.pts-a.pts||a.d.tempoMin-b.d.tempoMin).map(x=>x.d);
    const textos=P.textos.map(t=>({t,pts:pontua(termos,[
      [t.titulo,10],[t.autor,7],[t.materia,6],[t.busca,6],[t.tema||"",5],[TIPO[t.tipo]||"",4],[t.chamada,3],
      [t.estado||"",6],[t.regiao||"",6],[t.cidade||"",7],[(t.interdisciplinar||[]).join(" "),5]
    ])})).filter(x=>x.pts>=0).sort((a,b)=>b.pts-a.pts).map(x=>x.t);
    const sequencias=(C.sequencias||[]).map(s=>({s,pts:pontua(termos,[
      [s.titulo,10],[s.materia,6],[s.chamada||"",3],[s.objetivo||"",3]
    ])})).filter(x=>x.pts>=0).sort((a,b)=>b.pts-a.pts).map(x=>x.s);
    const gestao=(C.gestao||[]).map(g=>({g,pts:pontua(termos,[
      [g.titulo,10],[g.situacao||"",6],[g.resumo||"",3]
    ])})).filter(x=>x.pts>=0).sort((a,b)=>b.pts-a.pts).map(x=>x.g);
    const colecoes=(C.colecoes||[]).flatMap(col=>(col.planos||[]).map(pl=>({
      id:pl.id,titulo:pl.titulo,serie:pl.serie,pergunta:pl.pergunta,
      colecaoId:col.id,colecaoNome:col.nome,
      _pts:pontua(termos,[[pl.titulo,10],[col.nome,7],[pl.pergunta||"",5],
        [(pl.objetivos||[]).join(" "),3],[pl.transversalidade||"",4],[pl.bncc||"",3]])
    }))).filter(x=>x._pts>=0).sort((a,b)=>b._pts-a._pts);
    return {dinamicas,textos,sequencias,gestao,colecoes};
  }
  // Filtro matéria + ano sobre o resultado da busca (e sobre o acervo
  // inteiro quando não há texto): é o que a busca da home promete.
  function anoCombina(anos, etapas, etapa, anoLabel){
    if(!etapa && !anoLabel) return true;
    const normAno=a=>String(a||"").replace(/\s*EM$/,"").trim();
    if(anoLabel && (anos||[]).map(normAno).includes(normAno(anoLabel))) return true;
    // sem ano específico daquela série, vale a etapa inteira
    return !!(etapa && (etapas||[]).includes(etapa) && !(anos||[]).length);
  }
  function filtrarBusca(res, materia, etapa, anoLabel){
    const matOk=lista=>!materia || (lista||[]).includes(materia) || (lista||[]).includes("Todas as matérias");
    return {
      dinamicas:(res.dinamicas||[]).filter(d=>matOk(d.materias)&&anoCombina(d.anos,d.etapas,etapa,anoLabel)),
      textos:(res.textos||[]).filter(t=>(!materia||t.materia===materia)&&anoCombina(t.anos,t.etapas,etapa,anoLabel)),
      sequencias:(res.sequencias||[]).filter(x=>!materia||x.materia===materia),
      gestao:res.gestao||[],
      // planos das coleções são do Ensino Médio e transversais:
      // somem com filtro de matéria ou de etapa diferente de Médio
      colecoes:(res.colecoes||[]).filter(x=>!materia&&(!etapa||etapa==="em"))
    };
  }
  function todosParque(){
    return {dinamicas:P.dinamicas.slice(),textos:P.textos.slice(),
      sequencias:(C.sequencias||[]).slice(),gestao:(C.gestao||[]).slice(),
      colecoes:(C.colecoes||[]).flatMap(col=>(col.planos||[]).map(pl=>({
        id:pl.id,titulo:pl.titulo,serie:pl.serie,pergunta:pl.pergunta,
        colecaoId:col.id,colecaoNome:col.nome})))};
  }
  function sugestoesBusca(){
    const base=["fotossíntese","fração","cordel","poesia","turma agitada","ditado","Camões","revisão","sem material","ENEM"];
    const mats=[...new Set(P.textos.map(t=>t.materia))];
    return base.concat(mats).slice(0,18);
  }
  // ---- recomendação cruzada honesta: etapa em comum + palavra em comum ----
  function palavras(txt){return new Set(norm(txt).split(/[^a-z0-9]+/).filter(w=>w.length>3));}
  function textoParaDinamica(d){
    const pw=palavras(d.busca+" "+d.titulo+" "+d.resumo);
    return P.textos.map(t=>{
      let pts=t.etapas.some(e=>d.etapas.includes(e))?2:0;
      palavras(t.busca+" "+t.materia+" "+t.titulo).forEach(w=>{if(pw.has(w))pts+=3;});
      return {t,pts};
    }).sort((a,b)=>b.pts-a.pts)[0];
  }
  function dinamicaParaTexto(t){
    const pw=palavras(t.busca+" "+t.materia+" "+t.titulo);
    return P.dinamicas.map(d=>{
      let pts=d.etapas.some(e=>t.etapas.includes(e))?2:0;
      palavras(d.busca+" "+d.titulo+" "+d.resumo).forEach(w=>{if(pw.has(w))pts+=3;});
      return {d,pts};
    }).sort((a,b)=>b.pts-a.pts)[0];
  }

  function tagsDinamica(d) {
    return `<div class="pq-tags">
      <span class="pq-tag pq-tag-azul">${esc(OBJETIVO[d.objetivo] || d.objetivo)}</span>
      <span class="pq-tag pq-tag-amarelo">${d.tempoMin} min</span>
      <span class="pq-tag">${esc(ENERGIA[d.energia] || d.energia)}</span>
      <span class="pq-tag pq-tag-rosa">${d.etapas.map(e => ETAPA[e]).join(" · ")}</span>
      ${(d.materias||[]).map(m=>`<span class="pq-tag">${esc(m)}</span>`).join("")}
      ${(d.bncc||[]).slice(0,2).map(c=>`<span class="pq-tag pq-tag-azul">${esc(c)}</span>`).join("")}
    </div>`;
  }
  function cardDinamica(d) {
    const completa = d.titulo + "\n" + d.resumo + "\n\nMateriais: " + d.materiais +
      "\n\nPasso a passo:\n" + d.passos.map((p, i) => (i + 1) + ". " + p).join("\n") +
      "\n\nVariação: " + d.variacao + (d.fonte ? "\n\nFonte: improwiki — " + d.fonte : "");
    return `<article class="pq-card" id="din-${esc(d.id)}" data-din="${esc(d.id)}">
      ${tagsDinamica(d)}
      <h3>${esc(d.titulo)}</h3>
      <p>${esc(d.resumo)}</p>
      <p><b>Materiais:</b> ${esc(d.materiais)}</p>
      <details>
        <summary>Passo a passo</summary>
        <ol>${d.passos.map(p => `<li>${esc(p)}</li>`).join("")}</ol>
        <p class="pq-variacao"><b>Variação:</b> ${esc(d.variacao)}</p>
        ${d.fonte ? `<p class="pq-fonte" style="font-size:.82em;opacity:.75;margin-top:6px">Inspirado em jogo clássico de improviso — <a href="${esc(d.fonte)}" target="_blank" rel="noopener">fonte: improwiki</a></p>` : ""}
      </details>
      <div class="pq-acoes">
        <a class="pq-btn pq-btn-sm pq-btn-azul" href="#/busca?q=${encodeURIComponent(d.busca)}">Planejamento relacionado</a>
        <button class="pq-btn pq-btn-sm" data-pq-copy="${esc(completa)}" data-pq-msg="Dinâmica copiada! ✓">Copiar dinâmica</button>
        <button class="pq-btn pq-btn-sm pq-btn-amarelo" data-pq-copy="${esc(d.diario)}" data-pq-msg="Texto do diário copiado! ✓">Copiar diário</button>
        <button class="pq-btn pq-btn-sm btn-projetor" data-pq-projetor="${esc(d.id)}">⛶ Projetor</button>
        ${btnFav("dinamica",d.id)}
      </div>
      ${(()=>{const r=textoParaDinamica(d);return r&&r.pts>=5?`<p class="pq-combina">Combina com o texto <a href="#/texto/${esc(r.t.id)}">“${esc(r.t.titulo)}”</a> (${esc(r.t.materia)}, 1 página).</p>`:"";})()}
    </article>`;
  }
  function projetarDinamica(d){
    if(!d||!window.AppPC) return;
    registraRecente("dinamica",d.id);
    const slides=[{titulo:d.titulo,texto:d.resumo+"\n\nMateriais: "+d.materiais+" · "+d.tempoMin+" min"}]
      .concat(d.passos.map((passo,i)=>({titulo:"Passo "+(i+1)+" de "+d.passos.length,texto:passo})))
      .concat([{titulo:"Variação",texto:d.variacao}]);
    AppPC.abrirProjetor({kicker:"Dinâmica · "+d.tempoMin+" min",titulo:d.titulo,slides});
  }
  function bindCopias(raiz) {
    bindFavs(raiz);
    (raiz || document).querySelectorAll("[data-pq-projetor]").forEach(b => {
      if (b._pqProj) return; b._pqProj = true;
      b.addEventListener("click", () => projetarDinamica(dinamicaPorId(b.getAttribute("data-pq-projetor"))));
    });
    (raiz || document).querySelectorAll("[data-pq-copy]").forEach(b => {
      if (b._pqBound) return; b._pqBound = true;
      b.addEventListener("click", () => copyText(b.getAttribute("data-pq-copy"), b.getAttribute("data-pq-msg")));
    });
  }

  // ---------- home: Hoje na sua sala ----------

  function painelContinuar(){
    const rec=lsGet(LS_PQ_REC), fav=lsGet(LS_PQ_FAV);
    if(!rec.length&&!fav.length) return "";
    const item=x=>{
      if(x.tipo==="dinamica"){const d=dinamicaPorId(x.id); if(!d)return "";
        return `<a class="pq-mini" href="#/dinamicas?destaque=${esc(d.id)}"><span class="pq-mini-tipo pq-mini-din">Dinâmica</span><b>${esc(d.titulo)}</b><small>${d.tempoMin} min · ${esc(OBJETIVO[d.objetivo]||"")}</small></a>`;}
      const t=textoPorId(x.id); if(!t)return "";
      return `<a class="pq-mini" href="#/texto/${esc(t.id)}"><span class="pq-mini-tipo pq-mini-tex">Texto A4</span><b>${esc(t.titulo)}</b><small>${esc(t.autor)} · ${esc(t.materia)}</small></a>`;
    };
    const recHTML=rec.map(item).filter(Boolean).slice(0,4).join("");
    const favHTML=fav.map(item).filter(Boolean).slice(0,4).join("");
    if(!recHTML&&!favHTML) return "";
    return `<section class="pq pq-painel pq-continuar" aria-label="Continue de onde parou">
      <h2>Continue de onde parou</h2>
      <p class="pq-painel-sub">O app lembra de você neste aparelho — sem precisar caçar de novo.</p>
      ${recHTML?`<p class="pq-rotulo">Você abriu por último</p><div class="pq-minis">${recHTML}</div>`:""}
      ${favHTML?`<p class="pq-rotulo" style="margin-top:14px">♥ Seus favoritos</p><div class="pq-minis">${favHTML}</div>`:""}
    </section>`;
  }
  function homeHTML(materias) {
    const din = P.dinamicas[indiceDoDia(P.dinamicas.length, 1)];
    const tex = P.textos[indiceDoDia(P.textos.length, 2)];
    return `<section class="pq pq-hero" aria-label="Hoje na sua sala">
      <div class="pq-formas" aria-hidden="true">
        <span class="pq-circ" style="width:120px;height:120px;background:var(--pq-amarelo);right:-34px;top:-44px"></span>
        <span class="pq-circ" style="width:54px;height:54px;background:var(--pq-rosa);right:120px;bottom:-22px"></span>
        <span class="pq-circ" style="width:30px;height:30px;background:var(--pq-verde);right:64px;top:38px"></span>
      </div>
      <span class="pq-saudacao">${saudacao()} · Hoje na sua sala</span>
      <h1>Entre na sala com a <span class="pq-marcado">aula</span> <span class="pq-azul">pronta</span>.</h1>
      <p class="pq-sub">Busque pelo tema — ou só escolha a <b>matéria</b> e o <b>ano</b> da sua turma. Eu te entrego planejamento, dinâmica e texto para imprimir.</p>
      <form class="pq-busca-form" id="hero-search" role="search">
        <div class="pq-busca">
          <input type="search" name="q" list="pq-sugestoes" placeholder="Tema ou palavra: fração, poesia, Camões…" aria-label="Buscar planejamento, dinâmica ou texto" autocomplete="off">
          <datalist id="pq-sugestoes">${sugestoesBusca().map(x=>`<option value="${esc(x)}"></option>`).join("")}</datalist>
          <button type="submit">Buscar</button>
        </div>
        <div class="pq-busca-filtros">
          <label>Matéria
            <select class="pq-select" name="materia" aria-label="Filtrar por matéria">
              <option value="">Todas as matérias</option>
              ${(materias && materias.length ? materias : [...new Set(P.textos.map(t=>t.materia))].sort((a,b)=>a.localeCompare(b,"pt-BR"))).map(m=>`<option value="${esc(m)}">${esc(m)}</option>`).join("")}
            </select></label>
          <label>Ano / etapa
            <select class="pq-select" name="ano" aria-label="Filtrar por ano ou etapa">
              <option value="">Todos os anos</option>
              <optgroup label="Fundamental I">${[1,2,3,4,5].map(n=>`<option value="fi|${n}o">${n}º ano</option>`).join("")}</optgroup>
              <optgroup label="Fundamental II">${[6,7,8,9].map(n=>`<option value="fii|${n}o">${n}º ano</option>`).join("")}</optgroup>
              <optgroup label="Ensino Médio">${[1,2,3].map(n=>`<option value="em|${n}a">${n}ª série</option>`).join("")}</optgroup>
            </select></label>
        </div>
        <p class="pq-busca-dica">Ex.: <b>Matemática + 6º ano</b> já lista as aulas, dinâmicas e textos da turma — sem digitar nada.</p>
      </form>
    </section>

    <div class="pq pq-mundos" aria-label="Áreas do app">
      <a class="pq-mundo pq-m-azul" href="#/materias"><span class="pq-mundo-num" aria-hidden="true">1</span>
        <span class="pq-mundo-tag">Pack de Planejamentos</span><h3>Terra do Planejamento</h3>
        <p>Escolha a matéria e o ano, abra a aula pronta e copie o diário.</p></a>
      <a class="pq-mundo pq-m-vermelho" href="#/dinamicas"><span class="pq-mundo-num" aria-hidden="true">2</span>
        <span class="pq-mundo-tag">Turma agitada?</span><h3>Terra das Dinâmicas</h3>
        <p>Atividade lúdica para qualquer situação e tempo.</p></a>
      <a class="pq-mundo pq-m-amarelo" href="#/biblioteca"><span class="pq-mundo-num" aria-hidden="true">3</span>
        <span class="pq-mundo-tag">Imprimir e aplicar</span><h3>Biblioteca Viva</h3>
        <p>Poesia, texto de 1 página e leituras ilustradas de arte e patrimônio regional.</p></a>
      <a class="pq-mundo pq-m-verde" href="#/ferramentas"><span class="pq-mundo-num" aria-hidden="true">4</span>
        <span class="pq-mundo-tag">Usar na hora</span><h3>Ferramentas da Sala</h3>
        <p>Cronômetro, sorteador, barulho, grupos e gerador de prompt.</p></a>
      <a class="pq-mundo pq-m-rosa" href="#/enem"><span class="pq-mundo-num" aria-hidden="true">5</span>
        <span class="pq-mundo-tag">Reta final</span><h3>Terra do ENEM</h3>
        <p>Temas, simulado e redações nota 1000.</p></a>
      <a class="pq-mundo pq-m-azul" href="#/sequencias"><span class="pq-mundo-num" aria-hidden="true">6</span>
        <span class="pq-mundo-tag">Aulas encadeadas</span><h3>Minha Semana Resolvida</h3>
        <p>Aulas encadeadas por tema: abertura, dinâmica, texto e fechamento.</p></a>
      <a class="pq-mundo pq-m-verde" href="#/avaliacao"><span class="pq-mundo-num" aria-hidden="true">7</span>
        <span class="pq-mundo-tag">Prova montada</span><h3>Avaliação sem Sofrimento</h3>
        <p>Questões por habilidade, rubricas, recuperação e frases prontas.</p></a>
      <a class="pq-mundo pq-m-vermelho" href="#/gestao"><span class="pq-mundo-num" aria-hidden="true">8</span>
        <span class="pq-mundo-tag">Na hora do aperto</span><h3>Gestão de Turma</h3>
        <p>O que dizer e fazer: conflito, celular, indisciplina e pais.</p></a>
      <a class="pq-mundo pq-m-amarelo" href="#/turmas"><span class="pq-mundo-num" aria-hidden="true">9</span>
        <span class="pq-mundo-tag">Do seu jeito</span><h3>Minhas Turmas</h3>
        <p>Turmas salvas, coleções próprias e aula exportável em PDF.</p></a>
      <a class="pq-mundo pq-m-creme" href="https://profcansado.github.io/blog/" target="_blank" rel="noopener"><span class="pq-mundo-num" aria-hidden="true">10</span>
        <span class="pq-mundo-tag">Conteúdo novo</span><h3>Sala do Professor ↗</h3>
        <p>Blog: dinâmicas, jogos e notícias da educação explicadas.</p></a>
    </div>

    <div class="pq pq-dupla">
      <section class="pq-painel" aria-label="Aula pra amanhã">
        <h2>Aula pra amanhã</h2>
        <p class="pq-painel-sub">Escolha a matéria e o ano da turma — eu listo as aulas prontas dela.</p>
        <form id="pq-amanha">
          <div class="pq-busca-filtros">
            <label>Matéria
              <select class="pq-select" name="materia" aria-label="Matéria da aula de amanhã">
                <option value="">Todas as matérias</option>
                ${(materias && materias.length ? materias : [...new Set(P.textos.map(t=>t.materia))].sort((a,b)=>a.localeCompare(b,"pt-BR"))).map(m=>`<option value="${esc(m)}">${esc(m)}</option>`).join("")}
              </select></label>
            <label>Ano / etapa
              <select class="pq-select" name="ano" aria-label="Ano da turma">
                <option value="">Todos os anos</option>
                <optgroup label="Fundamental I">${[1,2,3,4,5].map(n=>`<option value="fi|${n}o">${n}º ano</option>`).join("")}</optgroup>
                <optgroup label="Fundamental II">${[6,7,8,9].map(n=>`<option value="fii|${n}o">${n}º ano</option>`).join("")}</optgroup>
                <optgroup label="Ensino Médio">${[1,2,3].map(n=>`<option value="em|${n}a">${n}ª série</option>`).join("")}</optgroup>
              </select></label>
          </div>
          <button class="pq-btn pq-btn-azul" type="submit" style="margin-top:14px">Ver aulas da minha turma</button>
        </form>
      </section>

      <section class="pq-painel" aria-label="Preciso pra agora">
        <h2>Preciso pra agora</h2>
        <p class="pq-painel-sub">A turma está aí, na sua frente? Toque na situação e aplique.</p>
        <div class="pq-agora">
          <a class="pq-agora-item" href="#/dinamicas?situacao=agitada"><b>Turma agitada</b><small>dinâmica pra baixar a energia</small></a>
          <a class="pq-agora-item" href="#/dinamicas?situacao=sobrou-tempo"><b>Sobraram 10 minutos</b><small>atividade curta, sem preparar nada</small></a>
          <a class="pq-agora-item" href="#/dinamicas?situacao=sem-material"><b>Sem material nenhum</b><small>só papel, caneta e a turma</small></a>
          <a class="pq-agora-item" href="#/dinamicas?situacao=comeco-aula"><b>Começo de aula</b><small>abertura pra prender a atenção</small></a>
        </div>
      </section>
    </div>`;
  }

  function montarPacote(situacao, tempo, etapa, aleatorio, rodada) {
    rodada = rodada || 0;
    let dins = P.dinamicas.filter(d =>
      d.etapas.includes(etapa) && d.tempoMin <= tempo &&
      (situacao !== "sem-material" || d.materiais === "nenhum") &&
      (aleatorio || (d.situacoes || []).includes(situacao)));
    let relaxou = "";
    if (!dins.length) { dins = P.dinamicas.filter(d => d.etapas.includes(etapa) && d.tempoMin <= tempo); relaxou = "Não tinha dinâmica exatamente para essa situação nesse tempo — trouxe a mais próxima que cabe."; }
    if (!dins.length) { dins = P.dinamicas.filter(d => d.etapas.includes(etapa)); relaxou = "Nesse tempo ficou apertado — trouxe uma dinâmica da sua etapa para adaptar."; }
    if (!dins.length) dins = P.dinamicas.slice();
    // rotação: cada clique em "outra combinação" anda na lista; nunca repete a última
    const ultimo = (()=>{try{return JSON.parse(localStorage.getItem(LS_PQ_PACOTE)||"null");}catch(e){return null;}})();
    const base = aleatorio ? Math.floor(Math.random()*dins.length)
      : indiceDoDia(dins.length, situacao.length + tempo) + rodada;
    let din = dins[((base % dins.length) + dins.length) % dins.length];
    if (ultimo && dins.length > 1 && din && din.id === ultimo.din) {
      din = dins[(dins.indexOf(din) + 1) % dins.length];
    }
    if (!din) return `<div class="pq-vazio">Ainda não há dinâmicas carregadas.</div>`;
    // texto: prefere o que combina com a dinâmica (etapa + palavra em comum)
    const rec = textoParaDinamica(din);
    let texs = P.textos.filter(t => t.etapas.includes(etapa));
    if (!texs.length) texs = P.textos.slice();
    let tex = (rec && rec.pts >= 5 && texs.includes(rec.t)) ? rec.t
      : texs[((indiceDoDia(texs.length, tempo + etapa.length) + rodada) % texs.length + texs.length) % texs.length];
    if (ultimo && texs.length > 1 && tex && tex.id === ultimo.tex && rodada > 0) {
      tex = texs[(texs.indexOf(tex) + 1) % texs.length];
    }
    try { localStorage.setItem(LS_PQ_PACOTE, JSON.stringify({din: din.id, tex: tex ? tex.id : null})); } catch(e) {}
    const sitRotulo = (SITUACOES.find(x => x[0] === situacao) || [])[1];
    const porque = aleatorio ? "Combinação surpresa da roleta do app."
      : `Pensado para “${sitRotulo || situacao}”, ${ETAPA[etapa]}, em até ${tempo} min de dinâmica.`;
    return `
      <p class="pq-pacote-porque">${esc(porque)}${relaxou ? " " + esc(relaxou) : ""}</p>
      <div class="pq-pacote-item"><span class="pq-passo">1 · Comece com a dinâmica (${din.tempoMin} min · ${esc(din.materiais)})</span>
        <b>${esc(din.titulo)}</b><p>${esc(din.resumo)}</p>
        <a class="pq-btn pq-btn-sm pq-btn-vermelho" href="#/dinamicas?destaque=${esc(din.id)}">Abrir passo a passo</a>
        ${btnFav("dinamica", din.id)}</div>
      ${tex ? `<div class="pq-pacote-item"><span class="pq-passo">2 · Texto de 1 página para imprimir</span>
        <b>${esc(tex.titulo)} — ${esc(tex.autor)}</b><p>${esc(tex.chamada)}</p>
        <a class="pq-btn pq-btn-sm pq-btn-amarelo" href="#/texto/${esc(tex.id)}">Ver e imprimir</a>
        ${btnFav("texto", tex.id)}</div>` : ""}
      <div class="pq-pacote-item"><span class="pq-passo">3 · Planejamento BNCC relacionado</span>
        <b>Buscar “${esc(din.busca)}” nos planejamentos do Pack</b>
        <p>Aula completa de 50 minutos, com atividade, avaliação e diário.</p>
        <a class="pq-btn pq-btn-sm pq-btn-azul" href="#/busca?q=${encodeURIComponent(din.busca)}">Buscar planejamento</a>
        <button class="pq-btn pq-btn-sm" data-pq-copy="${esc(din.diario)}" data-pq-msg="Texto do diário copiado! ✓">Copiar texto do diário</button></div>
      <button class="pq-btn pq-btn-sm" type="button" id="pq-outra">↻ Outra combinação</button>`;
  }
  function bindHome() {
    const amanha = document.getElementById("pq-amanha");
    if (amanha) amanha.addEventListener("submit", e => {
      e.preventDefault();
      const params = new URLSearchParams();
      if (amanha.materia.value) params.set("materia", amanha.materia.value);
      if (amanha.ano.value) params.set("ano", amanha.ano.value);
      location.hash = "#/busca" + (params.toString() ? "?" + params.toString() : "");
    });
    const form = document.getElementById("pq-montar");
    const pacote = document.getElementById("pq-pacote");
    if (!form || !pacote) return;
    let rodada = 0, ultimoModo = null;
    function mostra(aleatorio) {
      pacote.innerHTML = montarPacote(form.situacao.value, Number(form.tempo.value), form.etapa.value, aleatorio, rodada);
      pacote.classList.add("aberto");
      bindCopias(pacote);
      const outra = document.getElementById("pq-outra");
      if (outra) outra.addEventListener("click", () => { rodada++; mostra(ultimoModo); });
    }
    form.addEventListener("submit", e => { e.preventDefault(); rodada = 0; ultimoModo = false; mostra(false); });
    const s = document.getElementById("pq-surpreenda");
    if (s) s.addEventListener("click", () => { rodada++; ultimoModo = true; mostra(true); });
  }

  // ---------- Terra das Dinâmicas ----------
  // Coleções: trilhas temáticas derivadas do acervo real.
  const COLECOES = [
    ["primeira-semana", "Primeira semana", d => ["abertura", "colaboracao"].includes(d.objetivo)],
    ["pos-recreio", "Pós-recreio", d => (d.situacoes || []).includes("pos-recreio")],
    ["revisao-sem-prova", "Revisão sem prova", d => ["revisao", "avaliacao"].includes(d.objetivo)],
    ["fechamento-bimestre", "Fechamento de bimestre", d => d.objetivo === "fechamento"],
    ["sem-material", "Sem material nenhum", d => d.materiais === "nenhum"],
    ["dez-minutos", "Sobraram 10 minutos", d => d.tempoMin <= 10]
  ];
  function filtrarDinamicas(f) {
    const colecao = COLECOES.find(c => c[0] === f.colecao);
    return P.dinamicas.filter(d =>
      (!colecao || colecao[2](d)) &&
      (!f.situacao || (d.situacoes || []).includes(f.situacao)) &&
      (f.situacao !== "sobrou-tempo" || d.tempoMin <= 10) &&
      (f.situacao !== "sem-material" || d.materiais === "nenhum") &&
      (!f.tempo || d.tempoMin <= Number(f.tempo)) &&
      (!f.energia || d.energia === f.energia) &&
      (!f.etapa || d.etapas.includes(f.etapa)) &&
      (!f.material || (f.material === "nenhum" ? d.materiais === "nenhum" : d.materiais !== "nenhum")) &&
      (!f.objetivo || d.objetivo === f.objetivo) &&
      (!f.materia || (d.materias || []).includes(f.materia)) &&
      (!f.bncc || (d.bncc || []).some(c => norm(c).indexOf(norm(f.bncc)) === 0)));
  }
  // Seletor principal (matéria/ano): um toque, sem parede de chips.
  function selectFiltro(campo, rotulo, valor, opcoes, attr){
    return `<label class="pq-filtro-sel">${rotulo}
      <select class="pq-select" ${attr}="${campo}" aria-label="Filtrar por ${rotulo.toLowerCase()}">
        <option value="">${campo==="materia"?"Todas as matérias":campo==="ano"?"Todos os anos":"Todas"}</option>
        ${opcoes.map(([v,r])=>`<option value="${esc(v)}"${String(v)===String(valor)?" selected":""}>${esc(r)}</option>`).join("")}
      </select></label>`;
  }
  function viewDinamicas(query) {
    const f = {
      situacao: query.get("situacao") || "", tempo: query.get("tempo") || "",
      energia: query.get("energia") || "", etapa: query.get("etapa") || "",
      objetivo: query.get("objetivo") || "", colecao: query.get("colecao") || "",
      material: query.get("material") || "", materia: query.get("materia") || "",
      bncc: query.get("bncc") || ""
    };
    const algumFiltro = f.situacao || f.tempo || f.energia || f.etapa || f.objetivo || f.colecao || f.material || f.materia || f.bncc;
    const materiasDin = [...new Set(P.dinamicas.flatMap(d => d.materias || []))].sort((a,b)=>a.localeCompare(b,"pt-BR"));
    const ordemEnergia = { baixa: 0, media: 1, alta: 2 };
    const lista = filtrarDinamicas(f).slice().sort((a,b)=>
      (f.situacao === "agitada" || f.situacao === "pos-recreio"
        ? (ordemEnergia[a.energia]-ordemEnergia[b.energia]) || a.tempoMin-b.tempoMin
        : a.tempoMin-b.tempoMin || a.titulo.localeCompare(b.titulo,"pt-BR")));
    const grupo = (rotulo, campo, opcoes) => `
      <div class="pq-filtros"><span class="pq-rotulo">${rotulo}</span>
        <button class="pq-chip" data-pq-filtro="${campo}:" aria-pressed="${!f[campo]}">Todas</button>
        ${opcoes.map(([v, r]) => {
          const teste = Object.assign({}, f); teste[campo] = String(v);
          const n = filtrarDinamicas(teste).length;
          return `<button class="pq-chip" data-pq-filtro="${campo}:${v}" aria-pressed="${f[campo] === String(v)}" ${n===0&&f[campo]!==String(v)?'disabled title="Sem resultado com os outros filtros"':""}>${r} <small>(${n})</small></button>`;
        }).join("")}
      </div>`;
    return `<div class="pq">
      <div class="pq-cab"><h1>Terra das <span class="pq-marcado">Dinâmicas</span></h1>
      <p>${P.dinamicas.length} atividades lúdicas com material simples — filtre pela sua situação ou gire a roleta e aplique.</p></div>
      <div class="pq-busca-filtros pq-filtros-principais">
        ${selectFiltro("materia","Matéria",f.materia,materiasDin.map(m=>[m,m]),"data-pq-select")}
        ${selectFiltro("etapa","Etapa",f.etapa,[["fi","Fundamental I"],["fii","Fundamental II"],["em","Ensino Médio"]],"data-pq-select")}
        ${selectFiltro("situacao","Situação",f.situacao,SITUACOES,"data-pq-select")}
      </div>
      <details class="pq-mais-filtros" ${(f.tempo || f.energia || f.objetivo || f.material || f.bncc || f.colecao) ? "open" : ""}>
        <summary>Mais filtros — coleções, BNCC, tempo, energia, material e objetivo</summary>
        <div class="pq-filtros pq-colecoes"><span class="pq-rotulo">Coleções</span>
          ${COLECOES.map(([id, rotulo, pred]) => {
            const n = P.dinamicas.filter(pred).length;
            return `<a class="pq-chip pq-chip-colecao" href="#/dinamicas?colecao=${id}" aria-pressed="${f.colecao === id}">${rotulo} <small>(${n})</small></a>`;
          }).join("")}
        </div>
        <form class="pq-filtros" id="pq-filtro-bncc"><span class="pq-rotulo">Habilidade BNCC</span>
          <input class="pq-busca" type="search" name="bncc" value="${esc(f.bncc)}" placeholder="Ex.: EF06MA, EM13LP…" aria-label="Filtrar por código de habilidade BNCC" style="max-width:220px">
          <button class="pq-btn pq-btn-sm" type="submit">Filtrar</button>
          ${f.bncc ? `<a class="pq-btn pq-btn-sm" href="#/dinamicas">Limpar BNCC</a>` : ""}
        </form>
        ${grupo("Tempo", "tempo", [[10, "Até 10 min"], [20, "Até 20 min"], [50, "Aula inteira"]])}
        ${grupo("Energia", "energia", [["baixa", "Baixa"], ["media", "Média"], ["alta", "Alta"]])}
        ${grupo("Material", "material", [["nenhum", "Nenhum"], ["simples", "Material simples da sala"]])}
        ${grupo("Objetivo", "objetivo", Object.entries(OBJETIVO))}
      </details>
      <p class="pq-contagem">${lista.length} de ${P.dinamicas.length} dinâmica(s)${algumFiltro?" para esse filtro":" — das mais rápidas para as mais longas"}
        <button class="pq-btn pq-btn-sm pq-btn-vermelho" id="pq-roleta" style="margin-left:10px" ${lista.length?"":"disabled"}>Roleta: surpreenda-me</button>
        ${algumFiltro ? `<a class="pq-btn pq-btn-sm" href="#/dinamicas" style="margin-left:6px">Limpar filtros</a>` : ""}
      </p>
      ${lista.length
        ? `<div class="pq-grade">${lista.map(cardDinamica).join("")}</div>`
        : `<div class="pq-vazio"><b>Nenhuma dinâmica com essa combinação exata.</b><br>Os filtros se somam — tire um deles (tempo e energia costumam ser os que mais fecham) ou comece do zero.<br><br><a class="pq-btn pq-btn-vermelho" href="#/dinamicas">Ver as ${P.dinamicas.length} dinâmicas</a></div>`}
    </div>`;
  }
  function bindDinamicas(query) {
    const atual = {};
    ["situacao", "tempo", "energia", "etapa", "objetivo", "colecao", "material", "materia", "bncc"].forEach(k => {
      const v = query.get(k); if (v) atual[k] = v;
    });
    document.querySelectorAll("[data-pq-select]").forEach(sel => sel.addEventListener("change", () => {
      const campo = sel.getAttribute("data-pq-select");
      if (sel.value) atual[campo] = sel.value; else delete atual[campo];
      const qs = new URLSearchParams(atual).toString();
      location.hash = "#/dinamicas" + (qs ? "?" + qs : "");
    }));
    document.querySelectorAll("[data-pq-filtro]").forEach(b => b.addEventListener("click", () => {
      const [campo, valor] = b.getAttribute("data-pq-filtro").split(":");
      if (valor) atual[campo] = valor; else delete atual[campo];
      const qs = new URLSearchParams(atual).toString();
      location.hash = "#/dinamicas" + (qs ? "?" + qs : "");
    }));
    const formBncc = document.getElementById("pq-filtro-bncc");
    if (formBncc) formBncc.addEventListener("submit", e => {
      e.preventDefault();
      const v = formBncc.bncc.value.trim().toUpperCase();
      if (v) atual.bncc = v; else delete atual.bncc;
      const qs = new URLSearchParams(atual).toString();
      location.hash = "#/dinamicas" + (qs ? "?" + qs : "");
    });
    const roleta = document.getElementById("pq-roleta");
    if (roleta) roleta.addEventListener("click", () => {
      if (roletaTimer) return;
      const cards = Array.from(document.querySelectorAll(".pq-card[data-din]"));
      if (!cards.length) return;
      cards.forEach(c => c.classList.remove("pq-sorteada"));
      const recentesRoleta = lsGet("pq-roleta-recentes");
      const candidatas = cards.filter(c => !recentesRoleta.includes(c.dataset.din));
      const pool = candidatas.length ? candidatas : cards;
      const escolhe = () => pool[Math.floor(Math.random() * pool.length)];
      const guardaRoleta = id => lsSet("pq-roleta-recentes", [id].concat(recentesRoleta.filter(x => x !== id)).slice(0, Math.min(12, Math.max(0, cards.length - 1))));
      if (reduzMovimento()) {
        const c = escolhe();
        guardaRoleta(c.dataset.din);
        c.classList.add("pq-sorteada");
        c.scrollIntoView({ block: "center" });
        const det = c.querySelector("details"); if (det) det.open = true;
        registraRecente("dinamica", c.dataset.din);
        toast("A roleta escolheu: " + (dinamicaPorId(c.dataset.din) || {}).titulo);
        return;
      }
      let voltas = 0;
      const total = 10 + Math.floor(Math.random() * 8);
      const gira = setInterval(() => {
        cards.forEach(c => c.classList.remove("pq-sorteada"));
        const c = escolhe();
        c.classList.add("pq-sorteada");
        if (++voltas >= total) {
          guardaRoleta(c.dataset.din);
          clearInterval(gira); if (roletaTimer === gira) roletaTimer = null;
          registraRecente("dinamica", c.dataset.din);
          c.scrollIntoView({ behavior: "smooth", block: "center" });
          const det = c.querySelector("details"); if (det) det.open = true;
          toast("A roleta escolheu: " + (dinamicaPorId(c.dataset.din) || {}).titulo);
        }
      }, 110);
      roletaTimer = gira;
    });
    bindCopias(document);
    const destaque = query.get("destaque");
    if (destaque) {
      const el = document.getElementById("din-" + destaque);
      if (el) {
        registraRecente("dinamica", destaque);
        el.classList.add("pq-sorteada");
        const det = el.querySelector("details"); if (det) det.open = true;
        setTimeout(() => el.scrollIntoView({ behavior: reduzMovimento() ? "auto" : "smooth", block: "center" }), 60);
      }
    }
  }

  // ---------- Biblioteca Viva ----------
  // Leituras ilustradas (campo opcional secoes/capa): mesma folha A4 e
  // mesma estética; textos antigos sem secoes seguem no corpo puro.
  function figuraHtml(img) {
    if (!img || !img.src) return "";
    return `<figure class="pq-folha-figura"><img src="${esc(img.src)}" alt="${esc(img.alt || "")}" loading="lazy">` +
      (img.legenda ? `<figcaption>${esc(img.legenda)}</figcaption>` : "") + `</figure>`;
  }
  function secoesHtml(t) {
    return `<div class="pq-folha-secoes">` + t.secoes.map(s => `
      <section class="pq-folha-secao">
        ${s.titulo ? `<h2><span class="pq-marcado">${esc(s.titulo)}</span></h2>` : ""}
        ${(s.paragrafos || []).map(p => `<p>${esc(p)}</p>`).join("")}
        ${(s.lista && s.lista.length) ? `<ul>${s.lista.map(i => `<li>${esc(i)}</li>`).join("")}</ul>` : ""}
        ${figuraHtml(s.imagem)}
      </section>`).join("") + `</div>`;
  }
  // Folha impressa NEUTRA (2026-12-15, pedido de Igor): nada de marca
  // do app na folha — ela tem de parecer material do professor da sala.
  // Só título, área do conhecimento, Nome/Turma/Data, texto, imagens com
  // crédito de fonte real, pergunta final e "Agora é com você".
  // Autoria real continua creditada; texto original do app sai sem autor.
  const AUTOR_MARCA = ["Professor Cansado", "Texto do Professor Cansado", "Material do professor"];
  function autorFolha(t) {
    return AUTOR_MARCA.indexOf(t.autor) >= 0 ? "" : t.autor;
  }
  function fonteFolha(t) {
    let f = String(t.fonte || "");
    if (/Professor Cansado|Biblioteca Viva/.test(f)) {
      f = f.replace(/\s*[—–-]\s*versão curta escrita pelo Professor Cansado/i, "")
           .replace(/^Texto original (do|da) (App )?Professor Cansado$/i, "")
           .replace(/\s*·?\s*(App )?Professor Cansado\s*·?\s*Biblioteca Viva/i, "")
           .trim();
    }
    if (/^Texto e imagens do material enviado pelo professor$/i.test(f)) return "";
    return f;
  }
  // Texto longo em 2 colunas (leitura de jornal/revista); curto, 1 coluna.
  function corpoEmColunas(t) {
    if (t.secoes || t.tipo === "poesia") return false;
    return String(t.corpo || "").split(/\s+/).filter(Boolean).length > 600;
  }
  function viewBiblioteca(query) {
    const materia = query.get("materia") || "";
    const etapa = query.get("etapa") || "";
    const tipo = query.get("tipo") || "";
    const ano = query.get("ano") || "";
    const tema = query.get("tema") || "";
    const regiao = query.get("regiao") || "";
    const estado = query.get("estado") || "";
    const materias = [...new Set(P.textos.map(t => t.materia))].sort((a, b) => a.localeCompare(b, "pt-BR"));
    const anos = [...new Set(P.textos.flatMap(t => t.anos || []))];
    const temas = [...new Set(P.textos.map(t => t.tema).filter(Boolean))].sort((a, b) => a.localeCompare(b, "pt-BR"));
    const ordemRegiao = ["Sul", "Sudeste", "Centro-Oeste", "Nordeste", "Norte"];
    const regioes = [...new Set(P.textos.map(t => t.regiao).filter(Boolean))]
      .sort((a, b) => ordemRegiao.indexOf(a) - ordemRegiao.indexOf(b));
    const estados = [...new Set(P.textos.map(t => t.estado).filter(Boolean))].sort();
    const combina = (t, f) =>
      (!f.materia || t.materia === f.materia) &&
      (!f.etapa || t.etapas.includes(f.etapa)) &&
      (!f.tipo || t.tipo === f.tipo) &&
      (!f.ano || (t.anos || []).includes(f.ano)) &&
      (!f.tema || t.tema === f.tema) &&
      (!f.regiao || t.regiao === f.regiao) &&
      (!f.estado || t.estado === f.estado);
    const lista = P.textos.filter(t => combina(t, { materia, etapa, tipo, ano, tema, regiao, estado }))
      .slice().sort((a,b)=>a.materia.localeCompare(b.materia,"pt-BR")||a.titulo.localeCompare(b.titulo,"pt-BR"));
    const grupo = (rotulo, campo, valorAtual, opcoes) => `
      <div class="pq-filtros"><span class="pq-rotulo">${rotulo}</span>
        <button class="pq-chip" data-pq-bfiltro="${campo}:" aria-pressed="${!valorAtual}">Todas</button>
        ${opcoes.map(([v, r]) => {
          const teste = { materia, etapa, tipo, ano, tema, regiao, estado }; teste[campo] = v;
          const n = P.textos.filter(t => combina(t, teste)).length;
          return `<button class="pq-chip" data-pq-bfiltro="${campo}:${esc(v)}" aria-pressed="${valorAtual === v}" ${n===0&&valorAtual!==v?'disabled title="Sem resultado com os outros filtros"':""}>${esc(r)} <small>(${n})</small></button>`;
        }).join("")}
      </div>`;
    // Seletor de etapa intuitivo (2026-12-15, pedido de Igor): etapa é a
    // primeira decisão do professor — botões grandes no topo, não escondida
    // em "Mais filtros". Contagem respeita os outros filtros ativos.
    const contaEtapa = v => P.textos.filter(t => combina(t, { materia, etapa: v, tipo, ano, tema, regiao, estado })).length;
    const botaoEtapa = (v, nome, detalhe) => `
        <button type="button" class="pq-etapa-btn pq-etapa-${v || "todos"}" data-pq-bfiltro="etapa:${v}" aria-pressed="${etapa === v}">
          <b>${nome}</b><span>${detalhe}</span><small>${contaEtapa(v)} texto(s)</small>
        </button>`;
    return `<div class="pq">
      <div class="pq-cab"><h1>Biblioteca <span class="pq-marcado">Viva</span></h1>
      <p>Texto pronto pra imprimir e aplicar, de todas as matérias — poesia clássica, literatura brasileira, ciência e leituras ilustradas de arte e patrimônio regional, com atividade pronta. Abra, imprima, aplique.</p></div>
      <div class="pq-etapas" role="group" aria-label="Selecionar textos por etapa">
        <span class="pq-rotulo pq-etapas-rotulo">Para qual etapa?</span>
        <div class="pq-etapas-grade">
          ${botaoEtapa("", "Todos", "a biblioteca inteira")}
          ${botaoEtapa("fi", "Fundamental I", "1º ao 5º ano · CAIXA ALTA")}
          ${botaoEtapa("fii", "Fundamental II", "6º ao 9º ano")}
          ${botaoEtapa("em", "Ensino Médio", "1ª à 3ª série")}
        </div>
        ${etapa === "fi" ? `<p class="pq-etapas-nota">Fundamental I: o texto abre e imprime em <b>CAIXA ALTA</b>, para quem está aprendendo a ler. Dá para desligar na folha.</p>` : ""}
      </div>
      <div class="pq-busca-filtros pq-filtros-principais">
        ${selectFiltro("materia","Matéria",materia,materias.map(m=>[m,m]),"data-pq-bselect")}
        ${selectFiltro("ano","Ano / série",ano,anos.slice().sort((a,b)=>a.localeCompare(b,"pt-BR",{numeric:true})).map(a=>[a,a]),"data-pq-bselect")}
      </div>
      <details class="pq-mais-filtros" ${(tipo || regiao || tema || estado) ? "open" : ""}>
        <summary>Mais filtros — tipo, região, tema e estado</summary>
        ${grupo("Tipo", "tipo", tipo, [...new Set(P.textos.map(t=>t.tipo))].map(v=>[v, TIPO[v]||v]))}
        ${regioes.length ? grupo("Região", "regiao", regiao, regioes.map(r => [r, r])) : ""}
        ${grupo("Tema", "tema", tema, temas.map(t => [t, t]))}
        ${estados.length ? grupo("Estado", "estado", estado, estados.map(e => [e, e])) : ""}
      </details>
      <p class="pq-contagem">${lista.length} de ${P.textos.length} texto(s)${(materia||etapa||tipo||ano||tema||regiao||estado)?` para esse filtro <a class="pq-btn pq-btn-sm" href="#/biblioteca" style="margin-left:6px">Limpar filtros</a>`:" — ordenados por matéria"}</p>
      ${lista.length ? `<div class="pq-grade">${lista.map(t => `
        <a class="pq-card pq-texto-card" href="#/texto/${esc(t.id)}${etapa ? "?etapa=" + etapa : ""}">
          ${t.capa && t.capa.src ? `<img class="pq-texto-capa-img" src="${esc(t.capa.src)}" alt="${esc(t.capa.alt || "")}" loading="lazy">` : `<span class="pq-texto-capa" style="background:${esc(t.cor || "#1649C8")}"></span>`}
          <div class="pq-tags"><span class="pq-tag pq-tag-azul">${esc(t.materia)}</span>
          <span class="pq-tag pq-tag-amarelo">${esc(TIPO[t.tipo] || t.tipo)}</span>
          <span class="pq-tag pq-tag-rosa">${t.etapas.map(e => ETAPA[e]).join(" · ")}</span>
          ${t.estado ? `<span class="pq-tag pq-tag-verde">${esc(t.cidade ? t.cidade + " · " : "")}${esc(t.estado)}${t.regiao ? " · " + esc(t.regiao) : ""}</span>` : ""}</div>
          <h3>${esc(t.titulo)}</h3>
          <p class="pq-autor">${esc(t.autor)}</p>
          <p>${esc(t.chamada)}</p>
          <span class="pq-btn pq-btn-sm pq-btn-amarelo" style="align-self:flex-start;margin-top:auto">Abrir e imprimir</span>
        </a>`).join("")}</div>`
      : `<div class="pq-vazio"><b>Nenhum texto com essa combinação ainda.</b><br>Os filtros se somam — tire um deles ou veja a biblioteca inteira.<br><br><a class="pq-btn pq-btn-amarelo" href="#/biblioteca">Ver os ${P.textos.length} textos</a></div>`}
    </div>`;
  }
  function bindBiblioteca(query) {
    const atual = {};
    ["materia", "etapa", "tipo", "ano", "tema", "regiao", "estado"].forEach(k => { const v = query.get(k); if (v) atual[k] = v; });
    document.querySelectorAll("[data-pq-bselect]").forEach(sel => sel.addEventListener("change", () => {
      const campo = sel.getAttribute("data-pq-bselect");
      if (sel.value) atual[campo] = sel.value; else delete atual[campo];
      const qs = new URLSearchParams(atual).toString();
      location.hash = "#/biblioteca" + (qs ? "?" + qs : "");
    }));
    document.querySelectorAll("[data-pq-bfiltro]").forEach(b => b.addEventListener("click", () => {
      const bruto = b.getAttribute("data-pq-bfiltro");
      const i = bruto.indexOf(":");
      const campo = bruto.slice(0, i), valor = bruto.slice(i + 1);
      if (valor) atual[campo] = valor; else delete atual[campo];
      const qs = new URLSearchParams(atual).toString();
      location.hash = "#/biblioteca" + (qs ? "?" + qs : "");
    }));
  }

  function viewTexto(id, query) {
    const t = textoPorId(id);
    if (!t) return `<div class="pq"><div class="pq-vazio">Texto não encontrado. <a href="#/biblioteca">Voltar à Biblioteca Viva</a></div></div>`;
    const idx = P.textos.indexOf(t);
    const ant = P.textos[idx - 1], prox = P.textos[idx + 1];
    const prosa = t.tipo !== "poesia";
    // Caixa alta (2026-12-15, pedido de Igor): Fundamental I lê letra de
    // forma maiúscula. Liga sozinha quando o professor veio do filtro
    // Fundamental I (ou se o texto for só de FI); texto que também serve
    // FII/EM aberto por essas etapas sai normal. Interruptor na folha
    // deixa ligar/desligar manualmente em qualquer texto.
    const etapaCtx = query && query.get ? (query.get("etapa") || "") : "";
    const soFI = t.etapas.length === 1 && t.etapas[0] === "fi";
    const caixaAlta = etapaCtx === "fi" || soFI;
    const ctxQs = etapaCtx ? "?etapa=" + etapaCtx : "";
    return `<div class="pq">
      <div class="pq-cab pq-nao-imprime"><h1>${esc(t.titulo)}</h1>
      <p>${esc(t.chamada)}</p></div>
      <div class="pq-acoes pq-nao-imprime" style="margin-bottom:16px">
        <button class="pq-btn pq-btn-verde" id="pq-imprimir">${t.secoes ? "Imprimir leitura ilustrada (A4)" : "Imprimir esta página (A4)"}</button>
        ${window.PackAdaptar ? PackAdaptar.botaoHTML({ titulo: t.titulo, materia: t.materia, ano: (t.anos || []).join(" · "), tipo: "texto", texto: t.corpo || "", secoes: t.secoes ? t.secoes.map(s => ({ titulo: s.titulo, texto: (s.paragrafos || []).join("\n\n") })) : undefined, itens: t.atividade, adaptacaoExistente: t.adaptacao }) : ""}
        <button class="pq-btn btn-projetor" id="pq-projetor-texto">⛶ Projetor</button>
        <a class="pq-btn pq-btn-azul" href="#/busca?q=${encodeURIComponent(t.busca)}">Planejamento relacionado</a>
        <button class="pq-btn pq-btn-amarelo" data-pq-copy="${esc(t.diario)}" data-pq-msg="Texto do diário copiado! ✓">Copiar texto do diário</button>
        ${btnFav("texto", t.id)}
        <button type="button" class="pq-btn${caixaAlta ? " pq-btn-amarelo" : ""}" id="pq-caixa-alta" aria-pressed="${caixaAlta}" title="Letra de forma maiúscula, para o Fundamental I">Aa Caixa alta: ${caixaAlta ? "ligada" : "desligada"}</button>
        <a class="pq-btn" href="#/biblioteca${ctxQs}">Voltar à biblioteca</a>
      </div>
      ${caixaAlta ? `<p class="pq-etapas-nota pq-nao-imprime" style="margin:-6px 0 14px">Fundamental I: folha em <b>CAIXA ALTA</b> na tela e na impressão. Para voltar ao normal, desligue no botão “Aa Caixa alta”.</p>` : ""}
      <div class="pq-folha-wrap">
        <article class="pq-folha${t.secoes ? " pq-folha-longa" : ""}${caixaAlta ? " pq-caixa-alta" : ""}" id="pq-folha-texto" aria-label="Folha imprimível: ${esc(t.titulo)}">
          <div class="pq-folha-topo">
            <span class="pq-folha-area">${esc(t.materia)}</span>
          </div>
          <div class="pq-folha-nome"><span>Nome:</span><span>Turma:</span><span>Data:</span></div>
          <h1>${esc(t.titulo)}</h1>
          ${autorFolha(t) ? `<p class="pq-folha-autor">${esc(autorFolha(t))}${t.obra ? ` · ${esc(t.obra)}` : ""}</p>` : ""}
          ${figuraHtml(t.capa)}
          ${t.secoes ? secoesHtml(t) : `<div class="pq-folha-corpo${prosa ? " pq-prosa" : ""}${corpoEmColunas(t) ? " pq-colunas" : ""}">${esc(t.corpo)}</div>`}
          ${t.pergunta ? `<div class="pq-folha-pergunta">
            <h2>Pense e responda</h2>
            <p>${esc(t.pergunta)}</p>
            <div class="pq-linhas"></div>
          </div>` : ""}
          <div class="pq-folha-atividade">
            <h2>Agora é com você</h2>
            <ol>${t.atividade.map(a => `<li>${esc(a)}</li>`).join("")}${t.agora ? `<li>${esc(t.agora)}</li>` : ""}</ol>
          </div>
          ${fonteFolha(t) ? `<div class="pq-folha-rodape"><span>${esc(fonteFolha(t))}</span></div>` : ""}
        </article>
      </div>
      ${(t.gabarito || t.adaptacao || t.contexto) ? `<section class="pq-painel pq-nao-imprime" style="margin-bottom:20px" aria-label="Para o professor: gabarito e adaptação">
          <h2>Para o professor</h2>
          ${t.contexto ? `<p>${esc(t.contexto)}</p>` : ""}
          ${t.fonteConferencia ? `<p class="pq-painel-sub">Trecho conferido em: ${esc(t.fonteConferencia)}</p>` : ""}
          ${(t.anos || t.tema) ? `<p class="pq-painel-sub">${esc([t.tema, (t.anos||[]).join(" · ")].filter(Boolean).join(" — "))}</p>` : ""}
          ${(t.estado || t.interdisciplinar) ? `<p class="pq-painel-sub">${esc([[t.cidade, t.estado, t.regiao].filter(Boolean).join(" · "), (t.interdisciplinar||[]).length ? "Interdisciplinar: " + t.interdisciplinar.join(" + ") : ""].filter(Boolean).join(" — "))}</p>` : ""}
          ${t.gabarito ? `<p><b>Gabarito comentado</b></p><ol>${t.gabarito.map(g => `<li>${esc(g)}</li>`).join("")}</ol>` : ""}
          ${t.adaptacao ? `<p><b>Adaptação para quem tem dificuldade:</b> ${esc(t.adaptacao)}</p>` : ""}
        </section>` : ""}
      ${(()=>{const r=dinamicaParaTexto(t); const irmaos=P.textos.filter(x=>x.materia===t.materia&&x.id!==t.id).slice(0,3);
        return `<section class="pq-painel pq-nao-imprime" style="margin-bottom:20px" aria-label="Combina com">
          <h2>Combina com</h2>
          ${r&&r.pts>=5?`<p><b>Dinâmica:</b> <a href="#/dinamicas?destaque=${esc(r.d.id)}">${esc(r.d.titulo)}</a> (${r.d.tempoMin} min · ${esc(r.d.materiais)}) — abertura ou fechamento para esta leitura.</p>`:""}
          ${irmaos.length?`<p><b>Mais de ${esc(t.materia)}:</b> ${irmaos.map(x=>`<a href="#/texto/${esc(x.id)}">${esc(x.titulo)}</a>`).join(" · ")}</p>`:""}
        </section>`;})()}
      <div class="pq-acoes pq-nao-imprime" style="justify-content:space-between;margin-bottom:34px">
        ${ant ? `<a class="pq-btn" href="#/texto/${esc(ant.id)}${ctxQs}">← ${esc(ant.titulo)}</a>` : "<span></span>"}
        ${prox ? `<a class="pq-btn pq-btn-amarelo" href="#/texto/${esc(prox.id)}${ctxQs}">${esc(prox.titulo)} →</a>` : ""}
      </div>
    </div>`;
  }
  function bindTexto(id) {
    if (id) registraRecente("texto", id);
    const bCaps = document.getElementById("pq-caixa-alta");
    if (bCaps) bCaps.addEventListener("click", () => {
      const folha = document.getElementById("pq-folha-texto");
      if (!folha) return;
      const ligada = folha.classList.toggle("pq-caixa-alta");
      bCaps.setAttribute("aria-pressed", String(ligada));
      bCaps.classList.toggle("pq-btn-amarelo", ligada);
      bCaps.textContent = "Aa Caixa alta: " + (ligada ? "ligada" : "desligada");
    });
    const bproj = document.getElementById("pq-projetor-texto");
    if (bproj) bproj.addEventListener("click", () => {
      const t = textoPorId(id);
      if (!t || !window.AppPC) return;
      const blocos = t.secoes
        ? t.secoes.map(s => ({ titulo: s.titulo || t.titulo,
            texto: (s.paragrafos || []).concat((s.lista || []).map(i => "• " + i)).join("\n\n") })).filter(s => s.texto)
        : String(t.corpo || "").split(/\n\s*\n/).map(x => x.trim()).filter(Boolean)
            .map((bloco, i, arr) => ({ titulo: arr.length > 1 ? "Parte " + (i + 1) + " de " + arr.length : t.titulo, texto: bloco }));
      const slides = [{ titulo: t.titulo, texto: t.autor + " · " + t.materia + "\n\n" + t.chamada }]
        .concat(blocos)
        .concat([{ titulo: "Agora é com você", texto: t.atividade.map((a, i) => (i + 1) + ". " + a).join("\n\n") }]);
      AppPC.abrirProjetor({ kicker: "Biblioteca Viva · " + t.materia, titulo: t.titulo, slides });
    });
    const b = document.getElementById("pq-imprimir");
    if (b) b.addEventListener("click", () => {
      const t = textoPorId(id);
      const tituloAntes = document.title;
      // Folha neutra: o navegador carimba o título da aba no topo da
      // impressão; durante a impressão ele é só o título do texto.
      if (t) document.title = t.titulo;
      document.body.classList.add("pq-imprimindo");
      const limpa = () => { document.body.classList.remove("pq-imprimindo"); document.title = tituloAntes; window.removeEventListener("afterprint", limpa); };
      window.addEventListener("afterprint", limpa);
      window.print();
      setTimeout(limpa, 1500);
    });
    bindCopias(document);
  }

  // ---------- Ferramentas da Sala ----------
  function viewFerramentas() {
    return `<div class="pq">
      <div class="pq-cab"><h1>Ferramentas <span class="pq-marcado">da Sala</span></h1>
      <p>Para usar na hora da aula, projetando ou no celular: dinâmicas, tempo, sorteio, barulho, grupos sem papelzinho perdido — e o gerador de prompt com IA gratuita, logo abaixo.</p></div>
      <nav class="prova-entrada" aria-label="Prova pronta, correção rápida, bloco de notas e conselho e parecer">
        <a class="prova-card-entrada prova-card-prova" href="#/prova">
          <span class="prova-num" aria-hidden="true">1</span>
          <span class="prova-selo">Novo · frente e verso</span>
          <h2>Prova pronta</h2>
          <p>Ano, matéria e conteúdo em poucos toques. Folha neutra, cartão-resposta e gabarito comentado só na sua tela.</p>
        </a>
        <a class="prova-card-entrada prova-card-correcao" href="#/correcao">
          <span class="prova-num" aria-hidden="true">2</span>
          <span class="prova-selo">Novo · por toque</span>
          <h2>Correção rápida</h2>
          <p>Toque na letra que o aluno marcou: nota na hora e mapa de erros da turma com retomada sugerida.</p>
        </a>
        <a class="prova-card-entrada prova-card-notas" href="#/notas">
          <span class="prova-num" aria-hidden="true">3</span>
          <span class="prova-selo">Novo · sempre salvo</span>
          <h2>Bloco de notas</h2>
          <p>Um bloco para cada turma ou reunião, com páginas dentro. Escreveu, guardou — sem botão salvar.</p>
        </a>
        <a class="prova-card-entrada prova-card-parecer" href="#/parecer">
          <span class="prova-num" aria-hidden="true">4</span>
          <span class="prova-selo">Novo · fim de período</span>
          <h2>Conselho e parecer</h2>
          <p>Sua leitura de cada estudante vira parecer descritivo pronto, com base na BNCC. O número é só seu.</p>
        </a>
      </nav>
      <section class="pq-dinamicas-destaque" aria-label="Dinâmicas">
        <div class="pq-dd-texto">
          <span class="pq-dd-selo">Turma agitada?</span>
          <h2>Terra das <span class="pq-dd-marcado">Dinâmicas</span></h2>
          <p>Atividade lúdica para qualquer situação e tempo: escolha pela situação da turma e aplique agora.</p>
          <div class="pq-dd-acoes">
            <a class="pq-btn pq-btn-vermelho" href="#/dinamicas">Ver todas as dinâmicas</a>
            <a class="pq-chip" href="#/dinamicas?situacao=agitada">Turma agitada</a>
            <a class="pq-chip" href="#/dinamicas?situacao=sobrou-tempo">Sobraram 10 minutos</a>
            <a class="pq-chip" href="#/dinamicas?situacao=sem-material">Sem material</a>
          </div>
        </div>
        <div class="pq-dd-formas" aria-hidden="true"><span class="pq-dd-circ"></span><span class="pq-dd-meio"></span><span class="pq-dd-barra"></span></div>
      </section>
      <section class="pq-dinamicas-destaque" aria-label="Imprimíveis e plano do bimestre" style="margin-top:18px">
        <div class="pq-dd-texto">
          <span class="pq-dd-selo">Novo · papel na mão do aluno</span>
          <h2>Imprimíveis <span class="pq-dd-marcado">da revisão</span></h2>
          <p>Cole as palavras do conteúdo e saia com caça-palavras, palavras cruzadas, bingo ou flashcards prontos para imprimir, com gabarito.</p>
          <div class="pq-dd-acoes">
            <a class="pq-btn pq-btn-vermelho" href="#/imprimiveis">Criar imprimível</a>
            <a class="pq-chip" href="#/imprimiveis?tipo=caca">Caça-palavras</a>
            <a class="pq-chip" href="#/imprimiveis?tipo=cruzadas">Cruzadas</a>
            <a class="pq-chip" href="#/imprimiveis?tipo=bingo">Bingo</a>
            <a class="pq-chip" href="#/imprimiveis?tipo=flash">Flashcards</a>
          </div>
        </div>
        <div class="pq-dd-formas" aria-hidden="true"><span class="pq-dd-circ"></span><span class="pq-dd-meio"></span><span class="pq-dd-barra"></span></div>
      </section>
      <section class="pq-dinamicas-destaque" aria-label="Plano do bimestre" style="margin-top:18px">
        <div class="pq-dd-texto">
          <span class="pq-dd-selo">Novo · semana a semana</span>
          <h2>Plano do <span class="pq-dd-marcado">Bimestre</span></h2>
          <p>Escolha matéria e ano e o app monta o bimestre com aulas reais do acervo — você troca, remove, reordena, salva e imprime a tabela.</p>
          <div class="pq-dd-acoes">
            <a class="pq-btn pq-btn-azul" href="#/plano-bimestre">Montar meu plano</a>
          </div>
        </div>
        <div class="pq-dd-formas" aria-hidden="true"><span class="pq-dd-circ"></span><span class="pq-dd-meio"></span><span class="pq-dd-barra"></span></div>
      </section>
      ${mapaSalaHTML()}
      <div class="pq-ferramentas">
        <section class="pq-painel pq-ferramenta" aria-label="Cronômetro">
          <h2>Cronômetro</h2><p class="pq-painel-sub">Tempo da atividade, visível para a turma toda.</p>
          <div class="pq-timer-num" id="pq-timer-num">05:00</div>
          <div class="pq-barra"><i id="pq-timer-barra"></i></div>
          <div class="pq-presets">
            ${[1, 3, 5, 10, 15, 20].map(m => `<button class="pq-chip" data-pq-preset="${m}">${m} min</button>`).join("")}
          </div>
          <div class="pq-acoes" style="justify-content:center">
            <button class="pq-btn pq-btn-verde" id="pq-timer-toggle">Começar</button>
            <button class="pq-btn" id="pq-timer-mais">+1 min</button>
            <button class="pq-btn" id="pq-timer-reset">Zerar</button>
            <button class="pq-btn btn-projetor" id="pq-projetor-timer">⛶ Projetor</button>
          </div>
        </section>

        <section class="pq-painel pq-ferramenta" aria-label="Sorteador">
          <h2>Sorteador</h2><p class="pq-painel-sub">Um nome ou número por linha. Sorteia sem repetir se você marcar.</p>
          <label class="pq-rotulo" for="pq-sorteio-lista">Nomes ou números</label><textarea class="pq-textarea" id="pq-sorteio-lista" placeholder="Ana&#10;Bruno&#10;Carla&#10;…ou números: 1, 2, 3"></textarea>
          <div class="pq-resultado" id="pq-sorteio-resultado" aria-live="polite">?</div>
          <div class="pq-acoes" style="justify-content:center">
            <button class="pq-btn pq-btn-vermelho" id="pq-sortear">Sortear</button>
            <label style="font-weight:700;align-self:center"><input type="checkbox" id="pq-sortear-remover" checked> tirar o sorteado</label>
          </div>
        </section>

        <section class="pq-painel pq-ferramenta" aria-label="Medidor de Barulho">
          <h2>Medidor de Barulho</h2><p class="pq-painel-sub">Ligue o microfone e mostre pra turma, em decibéis, o tamanho do barulho da sala.</p>
          <div class="pq-db-num" id="pq-db-num" aria-hidden="true"><span class="pq-db-traco">—</span><small> dB</small></div>
          <p class="pq-db-comp" id="pq-db-comp" aria-live="polite">Ligue o microfone e descubra: a turma está mais para biblioteca ou para aspirador de pó?</p>
          <div class="pq-db-regua" aria-hidden="true">
            <span class="pq-db-pin" id="pq-db-pin" hidden></span>
          </div>
          <div class="pq-db-marcas" aria-hidden="true">
            <span>📚 Biblioteca<b>~40 dB</b></span>
            <span>💬 Conversa<b>~60 dB</b></span>
            <span>🚗 Trânsito<b>~85 dB</b></span>
          </div>
          <div class="pq-acoes" style="justify-content:center">
            <button class="pq-btn pq-btn-azul" id="pq-db-toggle">🎙 Medir com o microfone</button>
            <button class="pq-btn btn-projetor" id="pq-projetor-db">⛶ Projetor</button>
          </div>
          <details class="pq-db-nota">
            <summary>Como funciona a medição</summary>
            <p>Medição <b>aproximada</b>, feita neste aparelho: nada é gravado nem enviado, e não é instrumento calibrado. Para comparar: ~40 dB biblioteca · ~60 dB conversa normal · ~70 dB aspirador de pó · ~80–85 dB trânsito pesado. A escala é logarítmica: +10 dB ≈ o dobro do barulho percebido. Valores típicos em dBA (CDC/NIOSH e OMS) — <a href="https://www.cdc.gov/niosh/noise/about/noise.html" target="_blank" rel="noopener">fonte</a>.</p>
          </details>
        </section>

        <section class="pq-painel pq-ferramenta" aria-label="Formador de grupos">
          <h2>Formador de grupos</h2><p class="pq-painel-sub">Cole a lista da turma e escolha o tamanho do grupo.</p>
          <label class="pq-rotulo" for="pq-grupos-lista">Lista da turma</label><textarea class="pq-textarea" id="pq-grupos-lista" placeholder="Um nome por linha"></textarea>
          <div class="pq-form-linha" style="margin-top:10px">
            <label>Alunos por grupo
              <select class="pq-select" id="pq-grupos-tamanho">
                <option>2</option><option>3</option><option selected>4</option><option>5</option><option>6</option>
              </select></label>
          </div>
          <div class="pq-acoes">
            <button class="pq-btn pq-btn-amarelo" id="pq-grupos-formar">Formar grupos</button>
            <button class="pq-btn" id="pq-grupos-copiar" disabled>Copiar grupos</button>
          </div>
          <div class="pq-grupos-saida" id="pq-grupos-saida"></div>
        </section>
      </div>
    </div>`;
  }
  function embaralha(lista) {
    const a = lista.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function nomesDe(texto) {
    return String(texto || "").split(/[\n,;]+/).map(s => s.trim()).filter(Boolean);
  }
  let timer = null, dbStream = null, dbAnim = null, dbCtx = null, dbToken = 0, roletaTimer = null, sorteioTimer = null;
  function pararFerramentas() {
    dbToken++;
    if (timer) { clearInterval(timer); timer = null; }
    if (roletaTimer) { clearInterval(roletaTimer); roletaTimer = null; }
    if (sorteioTimer) { clearInterval(sorteioTimer); sorteioTimer = null; }
    if (dbAnim) { cancelAnimationFrame(dbAnim); dbAnim = null; }
    if (dbStream) { dbStream.getTracks().forEach(t => t.stop()); dbStream = null; }
    if (dbCtx) { try { dbCtx.close(); } catch(e) {} dbCtx = null; }
  }
  function bindFerramentas() {
    pararFerramentas();
    // cronômetro
    let total = 300, restante = 300, rodando = false;
    const num = document.getElementById("pq-timer-num");
    const barra = document.getElementById("pq-timer-barra");
    const toggle = document.getElementById("pq-timer-toggle");
    function pintaTimer() {
      const m = String(Math.floor(restante / 60)).padStart(2, "0");
      const s = String(restante % 60).padStart(2, "0");
      if (num) { num.textContent = m + ":" + s; num.style.color = restante <= 10 && restante > 0 ? "var(--pq-vermelho)" : ""; }
      if (barra) {
        barra.style.width = (total ? restante / total * 100 : 0) + "%";
        barra.style.background = restante <= 10 ? "var(--pq-vermelho)" : restante <= total / 3 ? "var(--pq-amarelo)" : "var(--pq-verde)";
      }
    }
    function apita() {
      try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        [0, 0.35, 0.7].forEach(atraso => {
          const o = ctx.createOscillator(), g = ctx.createGain();
          o.frequency.value = 880; o.connect(g); g.connect(ctx.destination);
          g.gain.setValueAtTime(0.18, ctx.currentTime + atraso);
          g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + atraso + 0.3);
          o.start(ctx.currentTime + atraso); o.stop(ctx.currentTime + atraso + 0.32);
        });
        setTimeout(() => { try { ctx.close(); } catch(e) {} }, 1400);
      } catch (e) {}
    }
    document.querySelectorAll("[data-pq-preset]").forEach(b => b.addEventListener("click", () => {
      total = restante = Number(b.dataset.pqPreset) * 60;
      rodando = false; if (timer) { clearInterval(timer); timer = null; }
      if (toggle) toggle.textContent = "Começar";
      pintaTimer();
    }));
    if (toggle) toggle.addEventListener("click", () => {
      if (rodando) {
        rodando = false; clearInterval(timer); timer = null; toggle.textContent = "Continuar"; return;
      }
      if (restante <= 0) restante = total;
      rodando = true; toggle.textContent = "Pausar";
      const fim = Date.now() + restante * 1000;
      timer = setInterval(() => {
        restante = Math.max(0, Math.round((fim - Date.now()) / 1000));
        pintaTimer();
        if (restante <= 0) {
          clearInterval(timer); timer = null; rodando = false;
          toggle.textContent = "Começar"; apita(); toast("Tempo esgotado!");
        }
      }, 250);
    });
    const mais = document.getElementById("pq-timer-mais");
    if (mais) mais.addEventListener("click", () => { restante += 60; total = Math.max(total, restante); pintaTimer(); });
    const reset = document.getElementById("pq-timer-reset");
    if (reset) reset.addEventListener("click", () => {
      rodando = false; if (timer) { clearInterval(timer); timer = null; }
      restante = total; if (toggle) toggle.textContent = "Começar"; pintaTimer();
    });
    pintaTimer();

    // sorteador
    const listaEl = document.getElementById("pq-sorteio-lista");
    const resultado = document.getElementById("pq-sorteio-resultado");
    const sortear = document.getElementById("pq-sortear");
    if (sortear) sortear.addEventListener("click", () => {
      if (sorteioTimer) return;
      const nomes = nomesDe(listaEl.value);
      if (!nomes.length) { toast("Cole os nomes primeiro (um por linha)."); listaEl.focus(); return; }
      const finaliza = () => {
        const i = Math.floor(Math.random() * nomes.length);
        resultado.textContent = nomes[i];
        if (document.getElementById("pq-sortear-remover").checked) {
          const resto = nomes.slice(); resto.splice(i, 1);
          listaEl.value = resto.join("\n");
          if (!resto.length) toast("Era o último da lista — cole os nomes de novo para recomeçar.");
        }
      };
      if (reduzMovimento()) { finaliza(); return; }
      let voltas = 0;
      const gira = setInterval(() => {
        resultado.textContent = nomes[Math.floor(Math.random() * nomes.length)];
        if (++voltas >= 12) { clearInterval(gira); if (sorteioTimer === gira) sorteioTimer = null; finaliza(); }
      }, 80);
      sorteioTimer = gira;
    });

    // medidor de barulho (microfone, aproximado, sem gravar)
    const dbBtn = document.getElementById("pq-db-toggle");
    const dbNum = document.getElementById("pq-db-num");
    const dbComp = document.getElementById("pq-db-comp");
    const dbPin = document.getElementById("pq-db-pin");
    let dbFaixaComp = -1;
    let dbAtual = null;
    // régua de 30 a 100 dB: pin e cor do número seguem a faixa
    function pintarDb(db) {
      dbAtual = db;
      if (!dbNum) return;
      if (db == null) {
        dbNum.innerHTML = '<span class="pq-db-traco">—</span><small> dB</small>';
        dbNum.className = "pq-db-num";
        if (dbPin) dbPin.hidden = true;
        return;
      }
      const faixa = db < 55 ? "verde" : db < 70 ? "amarela" : "vermelha";
      dbNum.innerHTML = "~" + db + "<small> dB</small>";
      dbNum.className = "pq-db-num faixa-" + faixa;
      if (dbPin) {
        dbPin.hidden = false;
        dbPin.style.left = Math.max(0, Math.min(100, (db - 30) / 70 * 100)) + "%";
      }
    }
    function pararMedidor() {
      dbToken++;
      if (dbAnim) { cancelAnimationFrame(dbAnim); dbAnim = null; }
      if (dbStream) { dbStream.getTracks().forEach(t => t.stop()); dbStream = null; }
      if (dbCtx) { try { dbCtx.close(); } catch(e) {} dbCtx = null; }
    }
    if (dbBtn) dbBtn.addEventListener("click", async () => {
      if (dbStream) {
        pararMedidor();
        dbBtn.textContent = "🎙 Medir com o microfone";
        pintarDb(null);
        dbFaixaComp = -1;
        if (dbComp) dbComp.textContent = "Ligue o microfone e descubra: a turma está mais para biblioteca ou para aspirador de pó?";
        return;
      }
      const meuToken = ++dbToken;
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        toast("Este aparelho/navegador não libera o microfone aqui.");
        return;
      }
      let stream;
      try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: {
          echoCancellation: false, noiseSuppression: false, autoGainControl: false
        } });
      } catch (e) {
        toast("Microfone não liberado — confira a permissão do navegador.");
        return;
      }
      if (meuToken !== dbToken || !document.getElementById("pq-db-toggle")) {
        stream.getTracks().forEach(t => t.stop()); return;
      }
      dbStream = stream;
      dbBtn.textContent = "⏹ Parar o medidor";
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      dbCtx = ctx;
      const fonte = ctx.createMediaStreamSource(dbStream);
      const analisador = ctx.createAnalyser();
      analisador.fftSize = 2048;
      fonte.connect(analisador);
      const dados = new Float32Array(analisador.fftSize);
      let dbSuave = null;
      const mede = () => {
        if (!dbStream) return;
        analisador.getFloatTimeDomainData(dados);
        let soma = 0;
        for (let i = 0; i < dados.length; i++) soma += dados[i] * dados[i];
        const rms = Math.sqrt(soma / dados.length);
        // calibração +90: a mesma do medidor do blog
        const bruto = Math.max(30, Math.min(100, 20 * Math.log10(rms || 0.0001) + 90));
        dbSuave = dbSuave == null ? bruto : dbSuave * 0.82 + bruto * 0.18;
        const db = Math.round(dbSuave);
        pintarDb(db);
        const comp = comparativoDb(db);
        if (dbComp && comp.indice !== dbFaixaComp) { dbFaixaComp = comp.indice; dbComp.textContent = comp.frase; }
        if (!dbNum.isConnected) return;
        dbAnim = requestAnimationFrame(mede);
      };
      mede();
    });

    // modo projetor ao vivo: cronômetro e medidor gigantes
    const projTimer = document.getElementById("pq-projetor-timer");
    if (projTimer) projTimer.addEventListener("click", () => {
      if (!window.AppPC) return;
      AppPC.abrirProjetor({ kicker: "Cronômetro", titulo: "Cronômetro", aoVivo: () => {
        const n = document.getElementById("pq-timer-num");
        const txt = n ? n.textContent : "--:--";
        return { grande: txt, legenda: txt === "00:00" ? "Tempo esgotado! ⏰" : "Tempo da atividade" };
      }});
    });
    const projDb = document.getElementById("pq-projetor-db");
    if (projDb) projDb.addEventListener("click", () => {
      if (!window.AppPC) return;
      const cores = { verde: "#159A6C", amarela: "#FFC400", vermelha: "#E63B2E" };
      AppPC.abrirProjetor({ kicker: "Medidor de Barulho", titulo: "Medidor de Barulho", aoVivo: () => {
        const comp = document.getElementById("pq-db-comp");
        const medindo = dbAtual != null;
        const cor = !medindo ? "verde" : dbAtual < 55 ? "verde" : dbAtual < 70 ? "amarela" : "vermelha";
        return {
          cor: cores[cor],
          grande: medindo ? "~" + dbAtual + " dB" : "— dB",
          legenda: medindo && comp ? comp.textContent
            : "Ligue o microfone e descubra: a turma está mais para biblioteca ou para aspirador de pó?",
          reguaDb: medindo ? dbAtual : null
        };
      }});
    });

    // grupos
    const formar = document.getElementById("pq-grupos-formar");
    const saida = document.getElementById("pq-grupos-saida");
    const copiar = document.getElementById("pq-grupos-copiar");
    let gruposTexto = "";
    if (formar) formar.addEventListener("click", () => {
      const nomes = embaralha(nomesDe(document.getElementById("pq-grupos-lista").value));
      if (nomes.length < 2) { toast("Cole pelo menos 2 nomes (um por linha)."); document.getElementById("pq-grupos-lista").focus(); return; }
      const tam = Number(document.getElementById("pq-grupos-tamanho").value);
      if (tam >= nomes.length) { toast("Grupo de " + tam + " com " + nomes.length + " alunos vira um grupo só — escolha um tamanho menor."); return; }
      const qtd = Math.max(1, Math.ceil(nomes.length / tam));
      const grupos = Array.from({ length: qtd }, () => []);
      nomes.forEach((n, i) => grupos[i % qtd].push(n));
      const cores = ["#FFC400", "#FF8FA3", "#159A6C", "#1649C8", "#E63B2E"];
      saida.innerHTML = grupos.map((g, i) =>
        `<div class="pq-grupo" style="border-top:10px solid ${cores[i % cores.length]}"><b>Grupo ${i + 1}</b>
         <ul>${g.map(n => `<li>${esc(n)}</li>`).join("")}</ul></div>`).join("");
      gruposTexto = grupos.map((g, i) => "Grupo " + (i + 1) + ": " + g.join(", ")).join("\n");
      copiar.disabled = false;
    });
    if (copiar) copiar.addEventListener("click", () => copyText(gruposTexto, "Grupos copiados! ✓"));
    bindMapaSala();
  }

  // ---------- Mapa da sala (arrastável + PDF) ----------
  const LS_MAPAS = "pq-mapas-sala", LS_MAPA_ULTIMO = "pq-mapa-ultimo";
  function mapaHoje() {
    const d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function mapaDataBR(iso) {
    const m = String(iso || "").match(/^(\d{4})-(\d{2})-(\d{2})$/);
    return m ? m[3] + "/" + m[2] + "/" + m[1] : "";
  }
  function mapaPadrao() {
    return { titulo: "", data: mapaHoje(), fileiras: 5, colunas: 6, formato: "individual",
             lugares: Array(30).fill(""), extras: [], lista: "" };
  }
  function mapaNormaliza(m) {
    const d = mapaPadrao();
    if (!m || typeof m !== "object") return d;
    const fileiras = Math.min(10, Math.max(2, Number(m.fileiras) || 5));
    const colunas = Math.min(10, Math.max(2, Number(m.colunas) || 6));
    const total = fileiras * colunas;
    const lugares = Array.isArray(m.lugares) ? m.lugares.slice(0, total).map(x => String(x || "")) : [];
    while (lugares.length < total) lugares.push("");
    return { titulo: String(m.titulo || ""), data: String(m.data || d.data),
             fileiras, colunas, formato: m.formato === "duplas" ? "duplas" : "individual",
             lugares, extras: Array.isArray(m.extras) ? m.extras.map(String).filter(Boolean) : [],
             lista: String(m.lista || "") };
  }
  function mapasSalvos() {
    try { const v = JSON.parse(localStorage.getItem(LS_MAPAS) || "{}"); return v && typeof v === "object" ? v : {}; }
    catch (e) { return {}; }
  }
  function turmasSalvasMapa() {
    try { const v = JSON.parse(localStorage.getItem("pq-turmas") || "[]");
      return Array.isArray(v) ? v.filter(t => t && t.nome) : []; } catch (e) { return []; }
  }
  function mapaSalaHTML() {
    const turmas = turmasSalvasMapa();
    const salvos = Object.keys(mapasSalvos()).sort((a, b) => a.localeCompare(b, "pt-BR"));
    const opts = n => Array.from({ length: 9 }, (_, i) => i + 2)
      .map(v => `<option value="${v}"${v === n ? " selected" : ""}>${v}</option>`).join("");
    return `<section class="pq-mapa-sala" id="pq-mapa-sala" aria-label="Mapa da sala">
      <div class="pq-mapa-cab">
        <span class="pq-mapa-selo">Novo · imprime em PDF</span>
        <h2>Mapa da <span class="pq-dd-marcado">Sala</span></h2>
        <p>Cole a lista da turma, arraste cada aluno para a carteira dele e baixe o mapa em PDF para imprimir ou afixar na parede. Fica salvo neste aparelho, por turma.</p>
      </div>
      <div class="pq-mapa-form">
        <label>Turma
          <input class="pq-select" id="pq-mapa-titulo" type="text" maxlength="60" placeholder="Ex.: 7º B da manhã" list="pq-mapa-turmas-lista">
          <datalist id="pq-mapa-turmas-lista">${turmas.map(t => `<option value="${esc(t.nome)}"></option>`).join("")}</datalist>
        </label>
        <label>Data
          <input class="pq-select" id="pq-mapa-data" type="date">
        </label>
        <label>Fileiras
          <select class="pq-select" id="pq-mapa-fileiras">${opts(5)}</select>
        </label>
        <label>Colunas
          <select class="pq-select" id="pq-mapa-colunas">${opts(6)}</select>
        </label>
        <label>Carteiras
          <select class="pq-select" id="pq-mapa-formato">
            <option value="individual">Individuais</option>
            <option value="duplas">Em duplas</option>
          </select>
        </label>
      </div>
      ${salvos.length ? `<div class="pq-mapa-salvos" aria-label="Mapas salvos neste aparelho">
        <span class="pq-rotulo" style="margin:0">Mapas salvos:</span>
        ${salvos.map(t => `<button type="button" class="pq-chip" data-mapa-abrir="${esc(t)}">${esc(t)}</button>`).join("")}
      </div>` : ""}
      <label class="pq-rotulo" for="pq-mapa-lista">Lista de alunos — um por linha</label>
      <textarea class="pq-textarea" id="pq-mapa-lista" rows="4" placeholder="Ana Beatriz&#10;Bruno Carvalho&#10;Carla Dias&#10;…"></textarea>
      <div class="pq-acoes pq-mapa-acoes">
        <button type="button" class="pq-btn pq-btn-vermelho" id="pq-mapa-montar">Montar mapa</button>
        <button type="button" class="pq-btn pq-btn-amarelo" id="pq-mapa-embaralhar">Embaralhar</button>
        <button type="button" class="pq-btn pq-btn-azul" id="pq-mapa-ordem">Ordem alfabética</button>
        <button type="button" class="pq-btn" id="pq-mapa-desfazer" disabled>Desfazer</button>
        <button type="button" class="pq-btn" id="pq-mapa-limpar">Limpar lugares</button>
      </div>
      <p class="pq-mapa-dica" id="pq-mapa-dica">Arraste um aluno para outra carteira para trocar de lugar — ou toque em um aluno e depois na carteira de destino. <span id="pq-mapa-contagem" aria-live="polite"></span></p>
      <div class="pq-mapa-quadro" id="pq-mapa-quadro">
        <div class="pq-mapa-lousa" aria-hidden="true"><span>Lousa</span><small>mesa do professor</small></div>
        <div class="pq-mapa-grade" id="pq-mapa-grade" role="group" aria-label="Carteiras da sala"></div>
        <div class="pq-mapa-extras" id="pq-mapa-extras" hidden>
          <span class="pq-rotulo" style="margin:0">Sem lugar ainda — arraste para uma carteira:</span>
          <div class="pq-mapa-extras-lista" id="pq-mapa-extras-lista"></div>
        </div>
      </div>
      <div class="pq-acoes pq-mapa-acoes" style="margin-top:16px">
        <button type="button" class="pq-btn pq-btn-verde" id="pq-mapa-pdf">Baixar / imprimir PDF</button>
        <label style="font-weight:700;align-self:center"><input type="checkbox" id="pq-mapa-afixar" checked> incluir folha grande para afixar</label>
        <span class="pq-mapa-salvo" id="pq-mapa-salvo" aria-live="polite"></span>
      </div>
      <div id="pq-mapa-impressao" aria-hidden="true"></div>
    </section>`;
  }
  function bindMapaSala() {
    const raiz = document.getElementById("pq-mapa-sala");
    if (!raiz) return;
    const $id = id => document.getElementById(id);
    const tituloEl = $id("pq-mapa-titulo"), dataEl = $id("pq-mapa-data"),
          fileirasEl = $id("pq-mapa-fileiras"), colunasEl = $id("pq-mapa-colunas"),
          formatoEl = $id("pq-mapa-formato"), listaEl = $id("pq-mapa-lista"),
          gradeEl = $id("pq-mapa-grade"), extrasEl = $id("pq-mapa-extras"),
          extrasListaEl = $id("pq-mapa-extras-lista"), contagemEl = $id("pq-mapa-contagem"),
          salvoEl = $id("pq-mapa-salvo"), desfazerEl = $id("pq-mapa-desfazer");
    let estado;
    try { estado = mapaNormaliza(JSON.parse(localStorage.getItem(LS_MAPA_ULTIMO) || "null")); }
    catch (e) { estado = mapaPadrao(); }
    const historico = [];
    let selecionado = null; // {tipo:"lugar"|"extra", indice}
    const CORES = ["#1649C8", "#E63B2E", "#FFC400", "#159A6C", "#FF8FA3"];

    function snapshot() { return JSON.parse(JSON.stringify(estado)); }
    function empilha() { historico.push(snapshot()); if (historico.length > 40) historico.shift(); }
    function salvar() {
      estado.titulo = tituloEl.value.trim();
      estado.data = dataEl.value || mapaHoje();
      estado.lista = listaEl.value;
      try {
        localStorage.setItem(LS_MAPA_ULTIMO, JSON.stringify(estado));
        if (estado.titulo) {
          const todos = mapasSalvos();
          todos[estado.titulo] = estado;
          localStorage.setItem(LS_MAPAS, JSON.stringify(todos));
          salvoEl.textContent = "Salvo neste aparelho · " + estado.titulo;
        } else salvoEl.textContent = "Dê um nome à turma para salvar o mapa.";
      } catch (e) { salvoEl.textContent = "Não consegui salvar neste aparelho."; }
    }
    function nomeDe(sel) {
      return sel.tipo === "lugar" ? estado.lugares[sel.indice] : estado.extras[sel.indice];
    }
    function poeNome(sel, nome) {
      if (sel.tipo === "lugar") estado.lugares[sel.indice] = nome;
      else if (nome) estado.extras[sel.indice] = nome;
      else estado.extras.splice(sel.indice, 1);
    }
    function troca(a, b) {
      if (!a || !b || (a.tipo === b.tipo && a.indice === b.indice)) return;
      const na = nomeDe(a), nb = nomeDe(b);
      if (!na && !nb) return;
      empilha();
      // extra -> lugar vazio: remove do extra depois de pôr no lugar
      if (a.tipo === "extra" && b.tipo === "lugar") { estado.lugares[b.indice] = na; estado.extras.splice(a.indice, 1); if (nb) estado.extras.push(nb); }
      else if (a.tipo === "lugar" && b.tipo === "extra") { estado.lugares[a.indice] = nb; estado.extras.splice(b.indice, 1); if (na) estado.extras.push(na); }
      else { poeNome(a, nb); poeNome(b, na); }
      selecionado = null;
      render(); salvar();
    }
    function render() {
      tituloEl.value = estado.titulo;
      dataEl.value = estado.data;
      fileirasEl.value = String(estado.fileiras);
      colunasEl.value = String(estado.colunas);
      formatoEl.value = estado.formato;
      if (document.activeElement !== listaEl) listaEl.value = estado.lista;
      const linhas = [];
      for (let f = 0; f < estado.fileiras; f++) {
        const celulas = [];
        for (let c = 0; c < estado.colunas; c++) {
          const i = f * estado.colunas + c;
          const nome = estado.lugares[i];
          const sel = selecionado && selecionado.tipo === "lugar" && selecionado.indice === i;
          celulas.push(`<button type="button" class="pq-carteira${nome ? " ocupada" : ""}${sel ? " selecionada" : ""}"
            data-mapa-lugar="${i}" style="--cor:${CORES[f % CORES.length]}"
            aria-label="Fileira ${f + 1}, coluna ${c + 1}: ${nome ? esc(nome) : "carteira vazia"}${nome ? ". Toque para selecionar e trocar de lugar." : ""}"
            aria-pressed="${!!sel}"><small>${f + 1}·${c + 1}</small><span>${nome ? esc(nome) : "vazia"}</span></button>`);
          if (estado.formato === "duplas" && c % 2 === 1 && c < estado.colunas - 1)
            celulas.push('<span class="pq-mapa-corredor" aria-hidden="true"></span>');
        }
        linhas.push(`<div class="pq-mapa-linha">${celulas.join("")}</div>`);
      }
      gradeEl.innerHTML = linhas.join("");
      extrasEl.hidden = !estado.extras.length;
      extrasListaEl.innerHTML = estado.extras.map((nome, i) => {
        const sel = selecionado && selecionado.tipo === "extra" && selecionado.indice === i;
        return `<button type="button" class="pq-mapa-extra${sel ? " selecionada" : ""}" data-mapa-extra="${i}"
          aria-label="Sem lugar: ${esc(nome)}. Toque para selecionar." aria-pressed="${!!sel}">${esc(nome)}</button>`;
      }).join("");
      const ocupadas = estado.lugares.filter(Boolean).length;
      contagemEl.textContent = ocupadas + " aluno(s) em " + estado.lugares.length + " carteiras" +
        (estado.extras.length ? " · " + estado.extras.length + " sem lugar" : "") + ".";
      desfazerEl.disabled = !historico.length;
    }
    function redimensiona() {
      empilha();
      const nomes = estado.lugares.filter(Boolean).concat(estado.extras);
      estado.fileiras = Number(fileirasEl.value);
      estado.colunas = Number(colunasEl.value);
      estado.formato = formatoEl.value;
      const total = estado.fileiras * estado.colunas;
      // preserva posições quando cabe; o que sobra vai para "sem lugar"
      const antigos = estado.lugares.slice();
      estado.lugares = Array(total).fill("");
      const sobra = [];
      antigos.forEach((nome, i) => {
        if (!nome) return;
        const f = Math.floor(i / (antigos.length / estado.fileiras || 1));
        if (i < total) estado.lugares[i] = nome; else sobra.push(nome);
      });
      estado.extras = sobra.concat(estado.extras.filter(n => !estado.lugares.includes(n)));
      selecionado = null;
      render(); salvar();
      void nomes;
    }
    [fileirasEl, colunasEl, formatoEl].forEach(el => el.addEventListener("change", redimensiona));
    tituloEl.addEventListener("change", () => {
      const nome = tituloEl.value.trim();
      const salvo = nome && mapasSalvos()[nome];
      if (salvo) { estado = mapaNormaliza(salvo); historico.length = 0; selecionado = null; render(); toast("Mapa de " + nome + " aberto."); }
      salvar();
    });
    dataEl.addEventListener("change", salvar);
    listaEl.addEventListener("change", salvar);
    raiz.querySelectorAll("[data-mapa-abrir]").forEach(b => b.addEventListener("click", () => {
      const salvo = mapasSalvos()[b.getAttribute("data-mapa-abrir")];
      if (salvo) { estado = mapaNormaliza(salvo); historico.length = 0; selecionado = null; render(); salvar(); }
    }));
    $id("pq-mapa-montar").addEventListener("click", () => {
      const nomes = nomesDe(listaEl.value);
      if (!nomes.length) { toast("Cole a lista de alunos primeiro (um por linha)."); listaEl.focus(); return; }
      empilha();
      estado.lugares = Array(estado.fileiras * estado.colunas).fill("");
      nomes.slice(0, estado.lugares.length).forEach((n, i) => { estado.lugares[i] = n; });
      estado.extras = nomes.slice(estado.lugares.length);
      selecionado = null;
      render(); salvar();
      toast(estado.extras.length
        ? estado.extras.length + " aluno(s) ficaram sem lugar — aumente fileiras/colunas."
        : "Mapa montado! Arraste para ajustar os lugares.");
    });
    $id("pq-mapa-embaralhar").addEventListener("click", () => {
      const nomes = estado.lugares.filter(Boolean).concat(estado.extras);
      if (nomes.length < 2) { toast("Monte o mapa primeiro."); return; }
      empilha();
      const mistura = embaralha(nomes);
      estado.lugares = Array(estado.fileiras * estado.colunas).fill("");
      mistura.slice(0, estado.lugares.length).forEach((n, i) => { estado.lugares[i] = n; });
      estado.extras = mistura.slice(estado.lugares.length);
      selecionado = null; render(); salvar();
    });
    $id("pq-mapa-ordem").addEventListener("click", () => {
      const nomes = estado.lugares.filter(Boolean).concat(estado.extras)
        .sort((a, b) => a.localeCompare(b, "pt-BR"));
      if (!nomes.length) { toast("Monte o mapa primeiro."); return; }
      empilha();
      estado.lugares = Array(estado.fileiras * estado.colunas).fill("");
      nomes.slice(0, estado.lugares.length).forEach((n, i) => { estado.lugares[i] = n; });
      estado.extras = nomes.slice(estado.lugares.length);
      selecionado = null; render(); salvar();
    });
    desfazerEl.addEventListener("click", () => {
      const anterior = historico.pop();
      if (!anterior) return;
      estado = mapaNormaliza(anterior);
      selecionado = null; render(); salvar();
    });
    $id("pq-mapa-limpar").addEventListener("click", () => {
      if (!estado.lugares.some(Boolean)) return;
      empilha();
      estado.extras = estado.lugares.filter(Boolean).concat(estado.extras);
      estado.lugares = estado.lugares.map(() => "");
      selecionado = null; render(); salvar();
      toast("Lugares limpos — os alunos estão em “sem lugar”. Desfazer volta tudo.");
    });

    // toque-toque (acessível) + arrastar com mouse/toque
    function selDe(el) {
      if (!el) return null;
      if (el.hasAttribute("data-mapa-lugar")) return { tipo: "lugar", indice: Number(el.getAttribute("data-mapa-lugar")) };
      if (el.hasAttribute("data-mapa-extra")) return { tipo: "extra", indice: Number(el.getAttribute("data-mapa-extra")) };
      return null;
    }
    let arrasto = null, suprimeClique = false;
    raiz.addEventListener("click", e => {
      if (suprimeClique) { suprimeClique = false; return; }
      const el = e.target.closest("[data-mapa-lugar],[data-mapa-extra]");
      if (!el) return;
      const sel = selDe(el);
      if (!selecionado) {
        if (!nomeDe(sel)) { toast("Carteira vazia — toque primeiro em um aluno."); return; }
        selecionado = sel; render();
        toast(nomeDe(sel) + " selecionado(a). Toque na carteira de destino.");
      } else if (selecionado.tipo === sel.tipo && selecionado.indice === sel.indice) {
        selecionado = null; render();
      } else troca(selecionado, sel);
    });
    raiz.addEventListener("pointerdown", e => {
      const el = e.target.closest("[data-mapa-lugar],[data-mapa-extra]");
      if (!el) return;
      const sel = selDe(el);
      if (!nomeDe(sel)) return;
      arrasto = { sel, el, x0: e.clientX, y0: e.clientY, ativo: false, fantasma: null, alvo: null };
    });
    raiz.addEventListener("pointermove", e => {
      if (!arrasto) return;
      const dx = e.clientX - arrasto.x0, dy = e.clientY - arrasto.y0;
      if (!arrasto.ativo && Math.hypot(dx, dy) > 9) {
        arrasto.ativo = true;
        const g = document.createElement("div");
        g.className = "pq-mapa-fantasma";
        g.textContent = nomeDe(arrasto.sel);
        document.body.appendChild(g);
        arrasto.fantasma = g;
        arrasto.el.classList.add("arrastando");
      }
      if (arrasto.ativo) {
        e.preventDefault();
        arrasto.fantasma.style.left = e.clientX + "px";
        arrasto.fantasma.style.top = e.clientY + "px";
        const sob = document.elementFromPoint(e.clientX, e.clientY);
        const alvoEl = sob && sob.closest ? sob.closest("[data-mapa-lugar],[data-mapa-extra]") : null;
        if (arrasto.alvoEl !== alvoEl) {
          if (arrasto.alvoEl) arrasto.alvoEl.classList.remove("alvo");
          arrasto.alvoEl = alvoEl;
          if (alvoEl && alvoEl !== arrasto.el) alvoEl.classList.add("alvo");
        }
      }
    }, { passive: false });
    function fimArrasto(e) {
      if (!arrasto) return;
      const a = arrasto; arrasto = null;
      if (a.fantasma) a.fantasma.remove();
      a.el.classList.remove("arrastando");
      if (a.alvoEl) a.alvoEl.classList.remove("alvo");
      if (!a.ativo) return;
      suprimeClique = true;
      setTimeout(() => { suprimeClique = false; }, 350);
      const alvo = selDe(a.alvoEl);
      if (alvo) troca(a.sel, alvo);
      void e;
    }
    raiz.addEventListener("pointerup", fimArrasto);
    raiz.addEventListener("pointercancel", fimArrasto);

    // PDF: folha A4 paisagem (professor) + folha grande para afixar
    function folhaHTML(afixar) {
      const linhas = [];
      for (let f = 0; f < estado.fileiras; f++) {
        const celulas = [];
        for (let c = 0; c < estado.colunas; c++) {
          const nome = estado.lugares[f * estado.colunas + c];
          celulas.push(`<div class="pq-folha-carteira${nome ? "" : " vazia"}" style="border-top:4mm solid ${CORES[f % CORES.length]}">
            <small>${f + 1}·${c + 1}</small><span>${nome ? esc(nome) : "—"}</span></div>`);
          if (estado.formato === "duplas" && c % 2 === 1 && c < estado.colunas - 1)
            celulas.push('<div class="pq-folha-corredor"></div>');
        }
        linhas.push(`<div class="pq-folha-linha">${celulas.join("")}</div>`);
      }
      const titulo = estado.titulo || "Minha turma";
      return `<article class="pq-mapa-folha${afixar ? " pq-mapa-folha-afixar" : ""}">
        <header>
          <div><p class="pq-folha-kicker">Mapa da sala</p>
          <h1>${afixar ? "Onde eu sento? · " : ""}${esc(titulo)}</h1></div>
          <p class="pq-folha-data">${esc(mapaDataBR(estado.data))}<br>${estado.lugares.filter(Boolean).length} alunos · ${estado.fileiras} fileiras × ${estado.colunas} colunas${estado.formato === "duplas" ? " · duplas" : ""}</p>
        </header>
        <div class="pq-folha-lousa">Lousa · mesa do professor</div>
        ${linhas.join("")}
        ${estado.extras.length ? `<p class="pq-folha-extras"><b>Sem lugar neste mapa:</b> ${estado.extras.map(esc).join(", ")}</p>` : ""}
        ${afixar ? "" : `<div class="pq-folha-obs"><b>Observações</b><span></span><span></span></div>`}
        <footer>Mapa salvo neste aparelho, sem enviar a lista para servidor nenhum.</footer>
      </article>`;
    }
    $id("pq-mapa-pdf").addEventListener("click", () => {
      if (!estado.lugares.some(Boolean)) { toast("Monte o mapa primeiro — cole a lista e toque em “Montar mapa”."); listaEl.focus(); return; }
      salvar();
      const alvo = $id("pq-mapa-impressao");
      alvo.innerHTML = folhaHTML(false) + ($id("pq-mapa-afixar").checked ? folhaHTML(true) : "");
      const tituloAntes = document.title;
      document.title = "Mapa da sala — " + (estado.titulo || "Minha turma");
      document.body.classList.add("pq-imprimindo-mapa");
      const limpa = () => { document.body.classList.remove("pq-imprimindo-mapa"); document.title = tituloAntes; window.removeEventListener("afterprint", limpa); };
      window.addEventListener("afterprint", limpa);
      window.print();
      setTimeout(limpa, 60000);
    });
    render();
  }

  window.PackParque = {
    homeHTML, bindHome, painelContinuar,
    viewDinamicas, bindDinamicas,
    viewBiblioteca, bindBiblioteca,
    viewTexto, bindTexto,
    viewFerramentas, bindFerramentas,
    pararFerramentas, buscarParque, filtrarBusca, todosParque, sugestoesBusca, comparativoDb
  };
})();
