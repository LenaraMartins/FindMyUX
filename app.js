/* FindMyUX — protótipo funcional
   Dados reais de METODOS (Banco_Metodos) e ARVORE (Logica_Arvore_Decisao). */

const ICONS = {
  arr:'<svg class="ico" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  back:'<svg class="ico" viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
  search:'<svg class="ico" viewBox="0 0 24 24"><circle cx="11" cy="11" r="6"/><path d="M20 20l-4.2-4.2"/></svg>',
  check:'<svg class="ico" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  plus:'<svg class="ico" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
  cmp:'<svg class="ico" viewBox="0 0 24 24"><path d="M4 8h13M13 4l4 4-4 4M20 16H7M11 12l-4 4 4 4"/></svg>',
  help:'<svg class="ico" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 015 .5c0 1.6-2.5 2-2.5 3.5M12 17v.5"/></svg>',
  x:'<svg class="ico" viewBox="0 0 24 24" style="width:14px;height:14px"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  refresh:'<svg class="ico" viewBox="0 0 24 24"><path d="M20 11A8 8 0 006 6.3M4 13a8 8 0 0014 4.7M20 4v6h-6M4 20v-6h6"/></svg>',
  map:'<svg class="ico" viewBox="0 0 24 24"><path d="M9 20l-6-2V5l6 2m0 13l6-2m-6 2V7m6 11l6 2V7l-6-2m0 15V5m0 2L9 5"/></svg>',
  book:'<svg class="ico" viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 016.5 17H20M4 4.5A2.5 2.5 0 016.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15z"/></svg>',
  list:'<svg class="ico" viewBox="0 0 24 24"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>',
  flag:'<svg class="ico" viewBox="0 0 24 24"><path d="M5 21V4M5 4h14l-3.5 4L19 12H5"/></svg>',
};

const PHASE_BY_SLUG = {};
ARVORE.fases.forEach(f => PHASE_BY_SLUG[f.slug] = f);

const METODO_BY_ID = {};
METODOS.forEach(m => METODO_BY_ID[m.id] = m);

// ---------- state ----------
const state = {
  comparar: load('avx_comparar', []), // array de ids de método (máx. 3), só para a sessão do navegador
};
function save(){
  localStorage.setItem('avx_comparar', JSON.stringify(state.comparar));
}
function load(key, fallback){
  try{ const v = JSON.parse(localStorage.getItem(key)); return v || fallback; }catch(e){ return fallback; }
}

function toast(msg){
  const t = document.getElementById('toast');
  t.innerHTML = ICONS.check + ' ' + msg;
  t.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(()=>t.classList.remove('show'), 2200);
}

function toggleComparar(id){
  const i = state.comparar.indexOf(id);
  if(i>-1){ state.comparar.splice(i,1); }
  else {
    if(state.comparar.length >= 3){ toast('Você pode comparar até 3 métodos por vez'); return; }
    state.comparar.push(id);
  }
  save(); render();
}


// ---------- lembrar o último lugar ----------
let navKind = 'back';          // 'push' (avançou), 'back' (voltar/recarregar) ou 'restore' (trocou de aba)
let curSection = 'home', curHash = '';
const NAV_KEY = 'avx_nav', SCROLL_KEY = 'avx_scroll';
let lastPlace = load(NAV_KEY, {});
let scrollPos = load(SCROLL_KEY, {});
function persistNav(){
  try{ localStorage.setItem(NAV_KEY, JSON.stringify(lastPlace)); }catch(e){}
}
function persistScroll(){
  try{
    const keys = Object.keys(scrollPos);
    if(keys.length > 60) keys.slice(0, keys.length-60).forEach(k=>delete scrollPos[k]);
    localStorage.setItem(SCROLL_KEY, JSON.stringify(scrollPos));
  }catch(e){}
}
window.addEventListener('scroll', ()=>{ if(curHash) scrollPos[curHash] = window.scrollY; }, {passive:true});
window.addEventListener('pagehide', persistScroll);
window.addEventListener('hashchange', persistScroll);
function sectionOf(route){
  if(route === '') return 'home';
  if(route === 'guia' || route === 'fase' || route === 'q' || route === 'resultado') return 'guia';
  if(route === 'metodo') return curSection === 'home' ? 'catalogo' : curSection; // a ficha pertence à seção de onde veio
  return route; // catalogo, comparar, mapa
}
const SECTION_HOME = {home:'#/', guia:'#/guia', catalogo:'#/catalogo', comparar:'#/comparar', mapa:'#/mapa'};
function goSection(sec){
  const target = lastPlace[sec] || SECTION_HOME[sec];
  navKind = 'restore';
  if(location.hash === target || (target === '#/' && (location.hash === '' || location.hash === '#'))) render();
  else location.hash = target;
}
function bindChrome(){
  document.querySelectorAll('nav.mainnav a, .brand').forEach(el=>{
    el.addEventListener('click', e=>{
      e.preventDefault();
      goSection(el.dataset.route !== undefined ? (el.dataset.route === '' ? 'home' : el.dataset.route) : 'home');
    });
  });
}

// ---------- routing ----------
// hash formats:
// #/                      -> home
// #/fase/<slug>           -> objective list
// #/q/<slug>/<obj>/<step> -> question step (obj = index, step = index)
// #/resultado/<slug>/<obj>/<caminho>
// #/catalogo
// #/comparar
// #/metodo/<id>
// #/mapa
function parseHash(){
  const h = location.hash.replace(/^#\/?/, '');
  const parts = h.split('/').filter(Boolean).map(decodeURIComponent);
  return parts;
}
function go(path){ navKind = 'push'; location.hash = path; }

window.addEventListener('hashchange', render);
window.addEventListener('DOMContentLoaded', ()=>{ bindChrome(); render(); });

// ---------- helpers ----------
function esc(s){
  return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
const SIGLAS = {
  "Think-Aloud Protocol (TAP)": "TAP",
  "Retrospective Think-Aloud (RTA)": "RTA",
  "Entrevista Contextual (Contextual Inquiry)": "CI",
  "Co-discovery / Paired Testing": "Co-D",
  "Wizard of Oz Testing": "WoZ",
  "Entrevista Pós-Teste": "EPT",
  "Focus Group de Usabilidade": "FG",
  "Teste Remoto Não-Moderado": "TRNM",
  "Teste Remoto Moderado": "TRM",
  "Five-Second Test": "5ST",
  "Tree Testing": "TT",
  "Card Sorting": "CS",
  "First Click Test": "FCT",
  "Avaliação Heurística": "AH",
  "Cognitive Walkthrough": "CW",
  "Pluralistic Walkthrough": "PW",
  "Perspective-Based Inspection": "PBI",
  "GOMS / KLM": "GOMS",
  "Heurísticas de Shneiderman (8 Regras de Ouro)": "SHN",
  "Outros Checklists de Inspeção (Ergolist, Consistency, Standards, FUI)": "CHK",
  "SUS - System Usability Scale": "SUS",
  "SUPR-Q": "SUPR-Q",
  "UMUX / UMUX-LITE": "UMUX",
  "UEQ - User Experience Questionnaire": "UEQ",
  "AttrakDiff": "AttrakDiff",
  "NASA-TLX": "NASA-TLX",
  "NPS - Net Promoter Score": "NPS",
  "CSAT - Customer Satisfaction": "CSAT",
  "QUIS - Questionnaire for User Interaction Satisfaction": "QUIS",
  "PSSUQ - Post-Study System Usability Questionnaire": "PSSUQ",
  "ASQ - After-Scenario Questionnaire": "ASQ",
  "HEART Framework (Google)": "HEART",
  "Task Time / Error Rate / Success Rate": "TES",
  "SEQ - Single Ease Question": "SEQ",
  "Eye Tracking": "ET",
  "GSR / EDA - Condutância da Pele": "GSR",
  "EEG - Eletroencefalografia": "EEG",
  "FACS - Facial Action Coding System": "FACS",
  "HRV / PPG - Frequência Cardíaca": "HRV",
  "fMRI em UX (Consumer Neuroscience)": "fMRI",
  "Auditoria WCAG (A/AA/AAA)": "WCAG",
  "Screen Reader Testing": "SRT",
  "Teste com Usuários com Deficiência (PcD)": "PcD",
  "Heatmaps & Session Recording": "HSR",
  "Análise de Funil & Fluxo": "AFF",
  "A/B Testing": "A/B",
  "Multivariate Testing (MVT)": "MVT",
  "Micro-surveys / Interceptação In-App": "MS",
  "Diary Study": "DS",
  "Usability Benchmarking": "UBM",
  "Guerrilla Usability Testing": "GUT",
  "Hallway Testing": "HT",
  "Desirability Testing (Reaction Cards)": "DT",
  "Teste de Usabilidade em VR/AR/XR": "XR",
  "Usability Testing em Sistemas Críticos": "UTC",
};
function acronym(nome){
  if(SIGLAS[nome]) return SIGLAS[nome];
  const m = nome.match(/\(([^)]+)\)\s*$/);
  if(m && m[1].length <= 10) return m[1];
  const words = nome.replace(/\(.*?\)/g,'').trim().split(/\s+/);
  if(words.length === 1) return words[0].slice(0,4).toUpperCase();
  return words.slice(0,3).map(w=>w[0]).join('').toUpperCase();
}
function baseName(nome){ return nome.replace(/\s*\([^)]*\)\s*$/, '').trim(); }
function phaseColorForMethod(m){
  const f = m.fase.toLowerCase();
  if(f.includes('descoberta') && !f.includes('produção') && !f.includes('validação')) return '#3B7A1E';
  if(f.includes('exploração')) return '#1F5FCC';
  if(f.includes('refinamento')) return '#C9990A';
  if(f.includes('validação')) return '#B5301C';
  if(f.includes('produção')) return '#7A2350';
  return '#4F646A';
}
function requerBool(txt){ return txt.toLowerCase().startsWith('sim'); }

function mcardHTML(m, opts){
  opts = opts || {};
  return `<div class="mcard" data-nav="metodo/${m.id}">
    <h4>${esc(m.nome)}</h4>
    <div class="cat">${esc(m.categoria)}</div>
    <div class="obj">${esc(m.objetivo)}</div>
    <div class="meta">
      <span class="pill">${esc(m.tipoDado)}</span>
      <span class="pill">${requerBool(m.requerUsuarios)?'Requer usuários':'Sem usuários'}</span>
    </div>
    <div class="foot"><span>${esc(m.tempo)||'—'}</span></div>
  </div>`;
}

// ---------- views ----------
function viewHome(){
  const nObj = ARVORE.fases.reduce((a,f)=>a+f.objetivos.length,0);
  const nCam = ARVORE.fases.reduce((a,f)=>a+f.objetivos.reduce((b,o)=>b+o.caminhos.length,0),0);
  const fases = ARVORE.fases.map(f=>`
    <div class="phase-row" style="--c:${f.cor}"><span class="dot"></span><div><b>${esc(f.nome)}</b><p>${esc(faseDesc(f.slug))}</p></div></div>`).join('');
  return `
  <div class="page intro">
    <div class="home-hero">
      <h1>Escolha o método certo para avaliar a sua interface</h1>
      <p>O FindMyUX é uma ferramenta educacional que ajuda estudantes de IHC e UX a decidir qual método de avaliação usar, a partir da situação real do projeto.</p>
      <div class="intro-cta">
        <button class="btn pri" data-nav="guia">Começar o guia ${ICONS.arr}</button>
        <button class="btn" data-nav="catalogo">${ICONS.book} Explorar o catálogo</button>
      </div>
    </div>

    <div class="intro-cols">
      <section>
        <h3 class="section-h">O que é</h3>
        <p>Existem dezenas de métodos para avaliar uma interface, e escolher entre eles não é simples para quem está começando. O FindMyUX organiza ${METODOS.length} métodos de avaliação de usabilidade e experiência do usuário em uma árvore de decisão.</p>
      </section>
      <section>
        <h3 class="section-h">Para que serve</h3>
        <p>Para indicar um método, você não precisa conhecer os nomes. As perguntas são sobre a sua situação: em que fase o projeto está, o que você quer descobrir e que recursos tem. No fim, você recebe um método, com o motivo da indicação.</p>
      </section>
    </div>

    <h3 class="section-h">Como funciona</h3>
    <ol class="steps">
      <li><b>Escolha a fase do projeto.</b><span>Do levantamento de necessidades até o produto já em uso.</span></li>
      <li><b>Diga o que você quer descobrir.</b><span>Cada fase tem objetivos próprios, como medir satisfação ou achar problemas de navegação.</span></li>
      <li><b>Responda perguntas curtas.</b><span>Cada resposta restringe as opções até restar uma recomendação, com a justificativa.</span></li>
    </ol>

    <h3 class="section-h">O que você encontra aqui</h3>
    <div class="feat-grid">
      <button class="feat" data-nav="guia"><b>Guia</b><span>As perguntas que levam ao método indicado para o seu caso.</span><i>${ICONS.arr}</i></button>
      <button class="feat" data-nav="catalogo"><b>Catálogo</b><span>Os ${METODOS.length} métodos, com busca, filtros e uma ficha completa de cada um.</span><i>${ICONS.arr}</i></button>
      <button class="feat" data-nav="comparar"><b>Comparador</b><span>Até 3 métodos lado a lado, com as diferenças destacadas.</span><i>${ICONS.arr}</i></button>
      <button class="feat" data-nav="mapa"><b>Mapa</b><span>Os ${nObj} objetivos e ${nCam} caminhos da árvore de decisão, para consulta.</span><i>${ICONS.arr}</i></button>
    </div>

    <h3 class="section-h">As cinco fases do projeto</h3>
    <div class="phase-list">${fases}</div>

    <h3 class="section-h">De onde vêm os dados</h3>
    <p class="intro-note">Os métodos e a árvore foram montados a partir do UXEvalMap, do Guia de Conhecimento de Usabilidade (Usability BoK) e de uma revisão de 104 artigos classificados. É um protótipo acadêmico: a indicação ajuda a decidir, mas não substitui o julgamento de quem conduz a avaliação.</p>
  </div>`;
}
function viewGuia(){
  const stations = ARVORE.fases.map(f => `
    <button class="pcard" style="--c:${f.cor}" data-nav="fase/${f.slug}">
      <b>${esc(f.nome)}</b>
      <span class="ct" style="color:${f.cor}">${f.objetivos.length} objetivo${f.objetivos.length>1?'s':''}</span>
      <p>${faseDesc(f.slug)}</p>
    </button>`).join('');
  return `
  <div class="page">
    <div class="home-hero">
      <h1>Qual método usar para avaliar a sua interface?</h1>
      <p>Responda algumas perguntas sobre o momento do seu projeto e descubra o método mais adequado, com o porquê da indicação.</p>
    </div>
    <h3 class="section-h">Em que fase está o seu projeto?</h3>
    <div class="pcards">${stations}</div>
    <div class="homefoot">
      <div class="dashbox">${ICONS.help}<span><b>Não sei em que fase estou.</b> <span class="mute">Comece pela fase que mais parece com a sua descrição acima.</span></span></div>
      <button class="btn" data-nav="catalogo">${ICONS.book} Explorar catálogo de ${METODOS.length} métodos</button>
      <button class="btn ghost" data-nav="mapa">${ICONS.map} Ver mapa da árvore</button>
    </div>
  </div>`;
}
function faseDesc(slug){
  return ({
    descoberta:'Ainda sem protótipo. Estou entendendo o problema e os usuários.',
    exploracao:'Tenho wireframes ou um fluxo de baixa fidelidade, nada navegável ainda.',
    refinamento:'Protótipo navegável, lo-fi avançado ou hi-fi, ainda não lançado.',
    validacao:'Versão quase final ou pronta para lançar, ainda antes do lançamento.',
    producao:'O produto já está no ar, com usuários reais usando.',
  })[slug] || '';
}

function viewFase(slug){
  const f = PHASE_BY_SLUG[slug];
  if(!f) return viewNotFound();
  const rows = f.objetivos.map((ob,i) => {
    return `<button class="ob" data-nav="q/${slug}/${i}/0">
      <div>
        <b>${esc(ob.objetivo)}</b>
      </div>
    </button>`;
  }).join('');
  return `
  <div class="page">
    <div class="topacts"><button class="btn ghost sm" data-nav="guia">${ICONS.back} Trocar de fase</button></div>
    <div class="crumbs"><button data-nav="guia">Guia</button> › <span>${esc(f.nome)}</span></div>
    <div class="phase-head" style="--c:${f.cor}"><span class="dot"></span><b>${esc(f.nome)}</b><span class="mute" style="font-size:13px">${esc(faseDesc(slug))}</span></div>
    <h2 class="d" style="margin:14px 0 20px">O que você quer descobrir?</h2>
    <div class="oblist">${rows}</div>
    <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-top:22px">
      <span class="mute" style="font-size:13px">Não achou o seu caso? <button class="lnk" data-nav="catalogo">Ver todos os métodos no catálogo</button></span>
    </div>
  </div>`;
}

function viewQuestion(slug, objIdx, stepIdx){
  const f = PHASE_BY_SLUG[slug];
  if(!f) return viewNotFound();
  const ob = f.objetivos[objIdx];
  if(!ob) return viewNotFound();

  // caminhos ainda compatíveis com as respostas já escolhidas (vêm via querystring-like hash state)
  const chosen = getChosenAnswers(slug, objIdx); // array of strings for steps [0..stepIdx-1]
  let candidatos = ob.caminhos.filter(c => chosen.every((a,k) => (c.passos[k]?.resposta||'') === a));

  // se não há mais pergunta neste passo (todos os candidatos têm passos.length <= stepIdx), vai pro resultado
  const temPerguntaAgora = candidatos.some(c => c.passos.length > stepIdx);
  if(!temPerguntaAgora){
    const idx = ob.caminhos.indexOf(candidatos[0]);
    location.replace(location.pathname + location.search + `#/resultado/${slug}/${objIdx}/${idx}`);
    return `<div class="page"></div>`;
  }

  const pergunta = candidatos.find(c=>c.passos[stepIdx])?.passos[stepIdx].pergunta;
  // opções únicas de resposta neste passo, entre os candidatos
  const respostas = [...new Set(candidatos.filter(c=>c.passos[stepIdx]).map(c=>c.passos[stepIdx].resposta))];


  const crumbTrail = chosen.map((a,k)=>esc(a)).join(' › ');
  const optsHTML = respostas.map(r => {
    const newChosen = [...chosen, r];
    const hash = `q/${slug}/${objIdx}/${stepIdx+1}?${encodeURIComponent(JSON.stringify(newChosen))}`;
    return `<button class="opt" data-nav="${hash}"><span class="rd"></span><span>${esc(r)}</span></button>`;
  }).join('');

  const backHash = stepIdx === 0
    ? `fase/${slug}`
    : `q/${slug}/${objIdx}/${stepIdx-1}?${encodeURIComponent(JSON.stringify(chosen.slice(0,-1)))}`;

  return `
  <div class="page">
    <div class="topacts"><button class="btn ghost sm" data-nav="${backHash}">${ICONS.back} Voltar</button></div>
    <div class="crumbs"><button data-nav="guia">Guia</button> › <button data-nav="fase/${slug}">${esc(f.nome)}</button> › <span>${esc(ob.objetivo)}</span>${crumbTrail?` › <span>${crumbTrail}</span>`:''}</div>
    <div class="split">
      <div class="qmain">
        <h2 class="d" style="margin-bottom:8px">${esc(pergunta)}</h2>
        <p class="mute" style="margin:0 0 20px">Escolha a opção que melhor descreve o seu caso.</p>
        ${optsHTML}
        <div class="navrow">
          <button class="lnk" id="explainBtn">${ICONS.help} Não sei, me explique</button>
        </div>
        <div id="explainBox" style="display:none" class="explain-box">
          Cada resposta restringe os métodos possíveis para este objetivo. Se nenhuma opção descreve bem o seu caso, escolha a mais próxima — você pode voltar e trocar a qualquer momento, ou consultar o <button class="lnk" data-nav="catalogo" style="font-size:inherit">catálogo completo</button> para decidir por conta própria.
        </div>
      </div>
      <aside class="why">
        <h4>Por que pergunto isso?</h4>
        <p>Sua resposta elimina os métodos que não se encaixam no seu cenário, até restar a recomendação final.</p>
        <dl>
          <dt>Objetivo desta tela</dt>
          <dd>${esc(ob.objetivo)}</dd>
          <dt>Fase do projeto</dt>
          <dd>${esc(f.nome)}</dd>
        </dl>
      </aside>
    </div>
  </div>`;
}
function getChosenAnswers(slug, objIdx){
  const parts = parseHash();
  // parts: ['q', slug, objIdx, stepIdx] possibly followed by '?json' merged into last part by decodeURIComponent earlier (we handle query separately)
  const h = location.hash;
  const qm = h.indexOf('?');
  if(qm === -1) return [];
  try{
    const json = decodeURIComponent(h.slice(qm+1));
    const arr = JSON.parse(json);
    return Array.isArray(arr) ? arr : [];
  }catch(e){ return []; }
}

function viewResultado(slug, objIdx, caminhoIdx){
  const f = PHASE_BY_SLUG[slug];
  const ob = f && f.objetivos[objIdx];
  const caminho = ob && ob.caminhos[caminhoIdx];
  if(!f || !ob || !caminho) return viewNotFound();

  const np = caminho.passos.length;
  const voltarHash = np === 0 ? `fase/${slug}` : `q/${slug}/${objIdx}/${np-1}?${encodeURIComponent(JSON.stringify(caminho.passos.slice(0,-1).map(p=>p.resposta)))}`;
  const ids = caminho.metodoIds;
  const metodos = ids.map(id=>METODO_BY_ID[id]).filter(Boolean);
  const principal = metodos[0];
  const combo = metodos.length > 1;

  const trail = [f.nome, ob.objetivo, ...caminho.passos.map(p=>p.resposta)];
  const trailHTML = `<div class="metro" style="--cols:${trail.length};max-width:${Math.min(trail.length*170,900)}px">
    ${trail.map((t,i)=>`<div class="st" style="--c:${f.cor};cursor:default"><b style="font-size:14px">${esc(t.length>30?t.slice(0,28)+'…':t)}</b></div>`).join('')}
  </div>`;

  const cardsHTML = metodos.map((m,i)=>{
    return `
    <div class="resultcard" style="${i>0?'margin-top:18px':''}">
      <div class="mute" style="font-size:14px;margin-bottom:8px">${combo ? `Parte ${i+1} de ${metodos.length} da recomendação` : 'Método recomendado para você'}</div>
      <p class="acr" style="--c:${phaseColorForMethod(m)}">${esc(acronym(m.nome))}</p>
      <h2 class="d" style="margin:12px 0 10px">${esc(baseName(m.nome))}</h2>
      <div>
        <span class="pill" style="background:${phaseColorForMethod(m)}22;color:${phaseColorForMethod(m)}">${esc(m.fase)}</span>
        <span class="pill">${esc(m.categoria)}</span>
        <span class="pill">${esc(m.tipoDado)}</span>
        <span class="pill">${requerBool(m.requerUsuarios)?'Requer usuários':'Sem usuários'}</span>
      </div>
      <p style="font-size:16px;max-width:64ch;margin:22px 0 0">${esc(m.objetivo)}</p>
      <div class="facts">
        <div><small>Tempo</small><strong>${esc(m.tempo)||'—'}</strong></div>
        <div><small>Recursos</small><strong>${esc((m.recursos||'').split(';')[0])||'—'}</strong></div>
        <div><small>Prioridade sugerida</small><strong>${esc(m.prioridade)||'—'}</strong></div>
        <div><small>Referência</small><strong>${esc(m.referencia)||'—'}</strong></div>
      </div>
      <div class="two">
        <div class="ok"><h5>Vale a pena porque</h5><p>${esc(m.beneficios)}</p></div>
        <div class="warn"><h5>Fique atento</h5><p>${esc(m.limitacoes)}</p></div>
      </div>
      <div class="acts">
        <button class="btn pri" data-nav="metodo/${m.id}">Ver ficha completa ${ICONS.arr}</button>
        <button class="btn" data-nav="comparar?add=${m.id}">${ICONS.cmp} Comparar com outros métodos</button>
      </div>
    </div>`;
  }).join('');

  return `
  <div class="page">
    <div class="topacts">
      <button class="btn ghost sm" data-nav="${voltarHash}">${ICONS.back} Voltar</button>
      <button class="btn ghost sm" data-nav="fase/${slug}">${ICONS.refresh} Refazer este caminho</button>
    </div>
    <div class="crumbs"><button data-nav="guia">Guia</button> › <button data-nav="fase/${slug}">${esc(f.nome)}</button> › <span>Resultado</span></div>
    <div style="margin:0 0 10px;font:600 15px var(--disp)">Como você chegou aqui</div>
    ${trailHTML}
    <p style="max-width:66ch;color:var(--p-mute);margin:14px 0 26px">${esc(caminho.justificativa)}</p>
    ${cardsHTML}

  </div>`;
}

function viewMetodo(id){
  const m = METODO_BY_ID[id];
  if(!m) return viewNotFound();
  const recursos = (m.recursos||'').split(';').map(s=>s.trim()).filter(Boolean);

  // onde aparece na árvore
  const ocorrencias = [];
  ARVORE.fases.forEach(f=>{
    f.objetivos.forEach((ob,oi)=>{
      ob.caminhos.forEach((c,ci)=>{
        if(c.metodoIds.includes(id)) ocorrencias.push({fase:f, ob, caminho:c, oi, ci});
      });
    });
  });

  // relacionados: mesma categoria, excluindo o próprio
  const relacionados = METODOS.filter(x=>x.categoria===m.categoria && x.id!==id).slice(0,4);

  return `
  <div class="page">
    <div class="crumbs"><button data-nav="catalogo">Catálogo</button> › <span>${esc(m.categoria)}</span></div>
    <h2 class="d" style="font-size:clamp(28px,4vw,42px);margin:10px 0 14px">${esc(m.nome)}</h2>
    <div style="margin-bottom:26px">
      <span class="pill" style="background:${phaseColorForMethod(m)}22;color:${phaseColorForMethod(m)}">${esc(m.fase)}</span>
      <span class="pill">${esc(m.tipoDado)}</span>
      <span class="pill">${requerBool(m.requerUsuarios)?'Requer usuários':'Sem usuários'}</span>
      <span class="pill">Prioridade ${esc(m.prioridade)||'—'}</span>
    </div>
    <div class="ficha">
      <div>
        <h3>Para que serve</h3>
        <p style="margin:0;font-size:16px;max-width:60ch">${esc(m.objetivo)}</p>

        <h3>Você vai precisar de</h3>
        <ul class="ck">${recursos.map(r=>`<li>${ICONS.check}${esc(r)}</li>`).join('') || '<li class="mute">Não especificado</li>'}</ul>

        <div class="two" style="margin-top:22px">
          <div class="ok"><h5>Vale a pena porque</h5><p>${esc(m.beneficios)}</p></div>
          <div class="warn"><h5>Fique atento</h5><p>${esc(m.limitacoes)}</p></div>
        </div>

        <h3>Onde aparece na árvore</h3>
        ${ocorrencias.length ? ocorrencias.map(o=>`
          <div class="mini-metro"><b>${esc(o.fase.nome)}</b> › ${esc(o.ob.objetivo)}${o.caminho.passos.length?' › '+o.caminho.passos.map(p=>esc(p.resposta)).join(' › '):''}
          <div style="margin-top:6px"><button class="lnk" data-nav="resultado/${o.fase.slug}/${o.oi}/${o.ci}" style="font-size:12px">Ver este caminho ${ICONS.arr}</button></div>
          </div>`).join('') : '<p class="mute">Indicado como complemento; não aparece como resultado direto na árvore.</p>'}
      </div>
      <aside class="aside">
        <div class="box"><h4>Em números</h4>
          <div class="kv"><span>Categoria</span><span>${esc(m.categoria)}</span></div>
          <div class="kv"><span>Tempo estimado</span><span>${esc(m.tempo)||'—'}</span></div>
          <div class="kv"><span>Requer usuários</span><span>${esc(m.requerUsuarios)||'—'}</span></div>
          <div class="kv"><span>Menções na revisão</span><span>${m.mencoes}</span></div>
          <div class="kv"><span>Referência</span><span>${esc(m.referencia)||'—'}</span></div>
        </div>
        ${relacionados.length?`<div class="box"><h4>Mesma categoria</h4>
          ${relacionados.map(r=>`<span class="pill clickable" data-nav="metodo/${r.id}">${esc(acronym(r.nome))}</span>`).join('')}
        </div>`:''}
      </aside>
    </div>
    <div class="acts" style="margin:28px 0 10px;padding-top:20px;border-top:1px solid var(--p-line)">
      <button class="btn pri" data-nav="comparar?add=${m.id}">${ICONS.cmp} Comparar com outros métodos</button>
    </div>
  </div>`;
}

const CATEGORIAS = [...new Set(METODOS.map(m=>m.categoria))].sort();
const FASES_CAT = [...new Set(METODOS.map(m=>m.fase))].sort();
const TIPOS = [...new Set(METODOS.map(m=>m.tipoDado))].sort();

function viewCatalogo(){
  if(window._catState === undefined) window._catState = load('avx_cat', {});
  const q = (window._catState?.q || '').toLowerCase();
  const cat = window._catState?.cat || '';
  const tipo = window._catState?.tipo || '';
  const semUsuarios = window._catState?.semUsuarios || false;

  let list = METODOS.filter(m=>{
    if(q && !(m.nome.toLowerCase().includes(q) || m.objetivo.toLowerCase().includes(q) || m.categoria.toLowerCase().includes(q))) return false;
    if(cat && m.categoria !== cat) return false;
    if(tipo && m.tipoDado !== tipo) return false;
    if(semUsuarios && requerBool(m.requerUsuarios)) return false;
    return true;
  });

  const optTag = (arr, cur) => arr.map(v=>`<option value="${esc(v)}" ${v===cur?'selected':''}>${esc(v)}</option>`).join('');

  return `
  <div class="page">
    <div class="crumbs"><button data-nav="">Início</button> › <span>Catálogo</span></div>
    <h2 class="d" style="margin:10px 0 6px">Catálogo de métodos</h2>

    <div class="catalog-toolbar">
      <div class="filter-group" style="flex:1 1 220px;max-width:320px">
        <label for="catSearch">Buscar</label>
        <div class="search"><span>${ICONS.search}</span><input id="catSearch" type="text" placeholder="Nome, objetivo ou categoria" value="${esc(window._catState?.q||'')}"></div>
      </div>
      <div class="filter-group">
        <label for="catCategoria">Categoria</label>
        <select id="catCategoria"><option value="">Todas</option>${optTag(CATEGORIAS, cat)}</select>
      </div>
      <div class="filter-group">
        <label for="catTipo">Tipo de dado</label>
        <select id="catTipo"><option value="">Todos</option>${optTag(TIPOS, tipo)}</select>
      </div>
      <div class="filter-group">
        <label>&nbsp;</label>
        <label class="chip ${semUsuarios?'on':''}" id="catSemUsuarios" style="user-select:none">${ICONS.check} Sem usuários reais</label>
      </div>
    </div>
    <div class="resultcount">${list.length} método${list.length!==1?'s':''} encontrado${list.length!==1?'s':''}</div>
    ${list.length ? `<div class="cards">${list.map(m=>mcardHTML(m)).join('')}</div>` : `<div class="empty">Nenhum método encontrado com esses filtros.</div>`}
  </div>`;
}

function viewComparar(){
  const ids = state.comparar;
  const selecionados = ids.map(id=>METODO_BY_ID[id]).filter(Boolean);

  const pq = (window._cmpState?.q || '').toLowerCase();
  let picklist = METODOS.filter(m=>{
    if(ids.includes(m.id)) return false;
    if(!pq) return true;
    return m.nome.toLowerCase().includes(pq) || m.objetivo.toLowerCase().includes(pq) || m.categoria.toLowerCase().includes(pq);
  }).slice(0, 8);

  const chips = selecionados.map(m=>`<div class="cmp-slot" style="background:var(--brand);color:#fff">${esc(acronym(m.nome))}<button data-act="cmp" data-id="${m.id}" aria-label="Remover ${esc(m.nome)}">${ICONS.x}</button></div>`).join('')
    || `<span class="mute" style="font-size:13px">Nenhum método selecionado ainda.</span>`;

  const pickerHTML = `
  <div class="cmp-picker" style="text-align:left;padding:20px 22px">
    <div style="font-weight:600;margin-bottom:10px">Métodos selecionados (${selecionados.length}/3)</div>
    <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:18px">${chips}</div>
    ${selecionados.length < 3 ? `
    <div class="search" style="max-width:420px;margin-bottom:12px">${ICONS.search}<input id="cmpSearch" type="text" placeholder="Buscar método para adicionar" value="${esc(window._cmpState?.q||'')}"></div>
    <div style="display:flex;flex-direction:column;gap:6px">
      ${picklist.length ? picklist.map(m=>`
        <button class="opt" style="padding:10px 14px" data-act="cmp" data-id="${m.id}">
          <span class="rd"></span>
          <span style="flex:1"><b style="font-weight:500">${esc(m.nome)}</b><br><span class="mute" style="font-size:12px">${esc(m.categoria)}</span></span>
        </button>`).join('') : `<div class="mute" style="font-size:13px;padding:8px 0">Nenhum método encontrado.</div>`}
    </div>` : `<div class="mute" style="font-size:13px">Limite de 3 métodos atingido. Remova um para adicionar outro.</div>`}
  </div>`;

  if(selecionados.length < 2){
    return `
    <div class="page">
      <div class="crumbs"><button data-nav="">Início</button> › <span>Comparador</span></div>
      <h2 class="d" style="margin:10px 0 6px">Comparador de métodos</h2>
      <p class="mute" style="margin:0 0 22px">Escolha pelo menos 2 métodos para comparar lado a lado.</p>
      ${pickerHTML}
    </div>`;
  }

  const metodos = selecionados;
  const rows = [
    ['Categoria', m=>m.categoria],
    ['Fase indicada', m=>m.fase],
    ['Objetivo principal', m=>m.objetivo],
    ['Tipo de dado', m=>m.tipoDado],
    ['Requer usuários reais', m=>m.requerUsuarios],
    ['Recursos necessários', m=>m.recursos],
    ['Tempo estimado', m=>m.tempo],
    ['Benefícios', m=>m.beneficios],
    ['Limitações', m=>m.limitacoes],
    ['Prioridade sugerida', m=>m.prioridade],
    ['Menções na revisão', m=>String(m.mencoes)],
    ['Referência', m=>m.referencia],
  ];

  return `
  <div class="page">
    <div class="crumbs"><button data-nav="">Início</button> › <span>Comparador</span></div>
    <h2 class="d" style="margin:10px 0 6px">Comparando ${metodos.length} método${metodos.length>1?'s':''}</h2>
    <p class="mute" style="margin:0 0 22px">Ajuste a seleção abaixo da tabela a qualquer momento.</p>
    <div style="overflow-x:auto">
    <table class="cmptable">
      <thead><tr><th></th>${metodos.map(m=>`<th style="width:auto"><div class="mname">${esc(acronym(m.nome))}</div><div class="mute" style="font-weight:400;font-size:12px;text-transform:none;letter-spacing:0">${esc(baseName(m.nome))}</div></th>`).join('')}</tr></thead>
      <tbody>
        ${rows.map(([label,fn])=>{
          const vals = metodos.map(fn);
          const diff = new Set(vals).size > 1;
          return `<tr>
            <th>${esc(label)}</th>
            ${vals.map(v=>`<td class="${diff?'diffcell':''}">${esc(v)||'—'}</td>`).join('')}
          </tr>`;
        }).join('')}
        <tr>
          <th>Ações</th>
          ${metodos.map(m=>`<td><button class="btn sm" data-nav="metodo/${m.id}">Ver ficha</button> <button class="btn sm danger" data-act="cmp" data-id="${m.id}">Remover</button></td>`).join('')}
        </tr>
      </tbody>
    </table>
    </div>
    <h3 class="section-h" style="margin:30px 0 14px">Ajustar seleção</h3>
    ${pickerHTML}
  </div>`;
}

function viewMapa(){
  const list = ARVORE.fases.map(f=>`
    <details ${f.slug==='validacao'?'open':''} style="margin-bottom:10px">
      <summary style="cursor:pointer;font:600 15px var(--disp);padding:10px 14px;border-radius:8px;background:${f.cor}14;color:${f.cor}">${esc(f.nome)} — ${f.objetivos.length} objetivos</summary>
      <div style="padding:10px 10px 4px 20px;border-left:2px solid ${f.cor}44;margin-left:10px">
        ${f.objetivos.map((ob,oi)=>`
          <details style="margin-bottom:6px">
            <summary style="cursor:pointer;font-weight:500;padding:6px 10px">${esc(ob.objetivo)}</summary>
            <div style="padding:4px 10px 10px 18px">
              ${ob.caminhos.map((c,ci)=>{
                const metodos = c.metodoIds.map(id=>METODO_BY_ID[id]?.nome).filter(Boolean).join(' + ');
                const trail = c.passos.map(p=>`<span class="mute">${esc(p.resposta)}</span>`).join(' → ');
                return `<div class="maprow">
                  <span class="maptrail">${trail||'<span class="mute">resultado direto</span>'}</span>
                  <button class="lnk maplink" data-nav="resultado/${f.slug}/${oi}/${ci}"><span>${esc(metodos)}</span> ${ICONS.arr}</button>
                </div>`;
              }).join('')}
            </div>
          </details>
        `).join('')}
      </div>
    </details>
  `).join('');

  return `
  <div class="page">
    <div class="crumbs"><button data-nav="">Início</button> › <span>Mapa da árvore</span></div>
    <h2 class="d" style="margin:10px 0 6px">Mapa da árvore de decisão</h2>
    <p class="mute" style="margin:0 0 22px">Todos os ${ARVORE.fases.reduce((a,f)=>a+f.objetivos.length,0)} objetivos e ${ARVORE.fases.reduce((a,f)=>a+f.objetivos.reduce((b,o)=>b+o.caminhos.length,0),0)} caminhos possíveis. Clique num caminho para ver a recomendação.</p>
    <div class="mapwrap" style="overflow:visible">${list}</div>
    <div class="legend"><span>Clique no nome de uma fase ou objetivo para abrir. Clique num caminho para ver o resultado.</span></div>
  </div>`;
}

function viewNotFound(){
  return `<div class="page"><h2 class="d">Página não encontrada</h2><p class="mute">Volte para o <button class="lnk" data-nav="">início</button>.</p></div>`;
}

// ---------- render / dispatch ----------
function currentRouteKey(){
  const parts = parseHash();
  return parts[0] || 'home';
}
function render(){
  const parts = parseHash().map(p=>p.split('?')[0]);
  let html = '';
  const route = parts[0] || '';
  if(route === '' ) html = viewHome();
  else if(route === 'guia') html = viewGuia();
  else if(route === 'fase') html = viewFase(parts[1]);
  else if(route === 'q') html = viewQuestion(parts[1], parseInt(parts[2]), parseInt(parts[3]));
  else if(route === 'resultado') html = viewResultado(parts[1], parseInt(parts[2]), parseInt(parts[3]));
  else if(route === 'metodo') html = viewMetodo(parts[1]);
  else if(route === 'catalogo') html = viewCatalogo();
  else if(route === 'comparar'){
    const addId = getQueryParam('add');
    if(addId && METODO_BY_ID[addId] && !state.comparar.includes(addId) && state.comparar.length < 3){
      state.comparar.push(addId); save();
      history.replaceState(null, '', '#/comparar');
    }
    html = viewComparar();
  }
  else if(route === 'mapa') html = viewMapa();
  else html = viewNotFound();

  const sec = sectionOf(route);
  document.getElementById('app').innerHTML = html;
  updateNav(sec);
  // guarda o último lugar de cada seção
  curSection = sec;
  const hashNow = location.hash || '#/';
  // A ficha de um método aberta a partir do Guia é só um desvio: o "último lugar" do Guia continua sendo a tela de onde ela foi aberta.
  const desvioDoGuia = (route === 'metodo' && sec === 'guia');
  if(!desvioDoGuia && (route !== 'q' || html.indexOf('class="qmain"')>-1)){ lastPlace[sec] = hashNow; persistNav(); }
  curHash = hashNow;
  // posição da rolagem: restaura ao voltar/trocar de aba; topo ao avançar
  const y = (navKind === 'push') ? 0 : (scrollPos[hashNow] || 0);
  navKind = 'back';
  window.scrollTo(0, y);
  bindEvents();
}
function getQueryParam(key){
  const h = location.hash;
  const qm = h.indexOf('?');
  if(qm === -1) return null;
  const params = new URLSearchParams(h.slice(qm+1));
  return params.get(key);
}

function updateNav(route){
  document.querySelectorAll('nav.mainnav a').forEach(a=>{
    a.classList.toggle('active', (a.dataset.route || 'home') === route);
  });
}

function bindEvents(){
  document.querySelectorAll('#app [data-nav], #toast [data-nav]').forEach(el=>{
    el.addEventListener('click', e=>{
      e.preventDefault();
      go(el.getAttribute('data-nav'));
    });
  });
  document.querySelectorAll('[data-act="cmp"]').forEach(el=>{
    el.addEventListener('click', e=>{ e.preventDefault(); e.stopPropagation(); toggleComparar(el.dataset.id); });
  });
  const explainBtn = document.getElementById('explainBtn');
  if(explainBtn){
    explainBtn.addEventListener('click', ()=>{
      const box = document.getElementById('explainBox');
      box.style.display = box.style.display === 'none' ? 'block' : 'none';
    });
  }
  // catalog filters
  const cs = document.getElementById('catSearch');
  if(cs){
    cs.addEventListener('input', ()=>{ window._catState = {...window._catState, q: cs.value}; renderCatalogOnly(); });
    cs.focus(); cs.setSelectionRange(cs.value.length, cs.value.length);
  }
  const ccat = document.getElementById('catCategoria');
  if(ccat) ccat.addEventListener('change', ()=>{ window._catState = {...window._catState, cat: ccat.value}; renderCatalogOnly(); });
  const ctipo = document.getElementById('catTipo');
  if(ctipo) ctipo.addEventListener('change', ()=>{ window._catState = {...window._catState, tipo: ctipo.value}; renderCatalogOnly(); });
  const csem = document.getElementById('catSemUsuarios');
  if(csem) csem.addEventListener('click', ()=>{ window._catState = {...window._catState, semUsuarios: !(window._catState?.semUsuarios)}; renderCatalogOnly(); });
  // comparador: busca de métodos para adicionar
  const cmps = document.getElementById('cmpSearch');
  if(cmps){
    cmps.addEventListener('input', ()=>{ window._cmpState = {...window._cmpState, q: cmps.value}; renderComparadorOnly(); });
    cmps.focus(); cmps.setSelectionRange(cmps.value.length, cmps.value.length);
  }
}
function renderCatalogOnly(){
  try{ localStorage.setItem('avx_cat', JSON.stringify(window._catState||{})); }catch(e){}
  document.getElementById('app').innerHTML = viewCatalogo();
  bindEvents();
}
function renderComparadorOnly(){
  document.getElementById('app').innerHTML = viewComparar();
  bindEvents();
}
