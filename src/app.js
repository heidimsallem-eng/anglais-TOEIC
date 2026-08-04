// ===== État & persistance =====
const STORE_KEY = "tc_state_v1";
const BOX_DELAYS = [0, 1, 3, 7, 16, 30]; // jours avant révision selon la boîte (0-5)

function todayStr(){
  const d = new Date();
  return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
}
function dayNum(str){ const [y,m,d] = str.split("-").map(Number); return Math.floor(new Date(y,m-1,d).getTime()/864e5); }

let S = load();
function load(){
  try{
    const raw = localStorage.getItem(STORE_KEY);
    if(raw){
      const s = JSON.parse(raw);
      if(!s.hist) s.hist = {};       // historique des scores de quiz (ajouté après coup)
      if(!s.capture) s.capture = []; // mots inconnus notés pendant la lecture
      if(!s.srsV) s.srsV = {};       // verbes irréguliers (ajouté après coup)
      // Ajouter verbIds à today si absent (sauvegarde ancienne)
      if(s.today && !s.today.verbIds) s.today = null;
      return s;
    }
  }catch(e){}
  return {srsW:{}, srsS:{}, srsV:{}, days:{}, streak:0, lastDone:null, goal:25, mode:"card", today:null, hist:{}, capture:[]};
}
function save(){ try{ localStorage.setItem(STORE_KEY, JSON.stringify(S)); }catch(e){} }

// ===== Sélection quotidienne (déterministe + priorités SRS) =====
function seededRandom(seed){
  let h = 2166136261;
  for(let i=0;i<seed.length;i++){ h ^= seed.charCodeAt(i); h = Math.imul(h, 16777619); }
  return function(){ h = Math.imul(h ^ (h>>>15), 2246822507); h = Math.imul(h ^ (h>>>13), 3266489909); return ((h ^= h>>>16)>>>0)/4294967296; };
}
function shuffle(arr, rnd){
  const a = arr.slice();
  for(let i=a.length-1;i>0;i--){ const j = Math.floor(rnd()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; }
  return a;
}
function pickDaily(pool, srs, n, seedSuffix){
  const t = dayNum(todayStr());
  const rnd = seededRandom(todayStr()+seedSuffix);
  const due=[], unseen=[], later=[];
  for(let i=0;i<pool.length;i++){
    const e = srs[i];
    if(!e) unseen.push(i);
    else if(e.d <= t) due.push(i);
    else later.push(i);
  }
  const sel = shuffle(due,rnd).concat(shuffle(unseen,rnd), shuffle(later,rnd)).slice(0,n);
  return shuffle(sel,rnd);
}
function ensureToday(){
  const ts = todayStr();
  if(!S.today || S.today.date !== ts){
    S.today = {
      date: ts,
      wordIds: pickDaily(WORDS, S.srsW, S.goal, "w"),
      sentIds: pickDaily(SENTENCES, S.srsS, S.goal, "s"),
      verbIds: pickDaily(VERBS, S.srsV, S.goal, "v"),
      wDone: 0, sDone: 0, vDone: 0, wOk: 0, sOk: 0, vOk: 0
    };
    save();
  }
}
function srsUpdate(srs, id, ok){
  const t = dayNum(todayStr());
  const e = srs[id] || {b:0, d:t};
  e.b = ok ? Math.min(e.b+1, 5) : 1;
  e.d = t + BOX_DELAYS[e.b];
  srs[id] = e;
}
function markSessionDone(){
  const ts = todayStr();
  if(!S.days[ts]) S.days[ts] = {w:0,s:0,v:0};
  S.days[ts].w = S.today.wDone; S.days[ts].s = S.today.sDone; S.days[ts].v = S.today.vDone;
  const goalHit = S.today.wDone >= S.today.wordIds.length && S.today.sDone >= S.today.sentIds.length && S.today.vDone >= S.today.verbIds.length;
  if(goalHit && S.lastDone !== ts){
    const yesterday = dayNum(ts) - 1;
    S.streak = (S.lastDone && dayNum(S.lastDone) === yesterday) ? S.streak + 1 : 1;
    S.lastDone = ts;
  }
  save();
}

// ===== Comparaison de réponses (tolérante) =====
function normalize(s){
  return s.toLowerCase()
    .normalize("NFD").replace(/[̀-ͯ]/g,"")
    .replace(/\(.*?\)/g," ")
    .replace(/[’']/g," ")
    .replace(/[.,!?;:"«»…-]/g," ")
    .replace(/\s+/g," ").trim();
}
const STOP_PREFIX = /^(to |a |an |the |un |une |le |la |les |des |du |de la |l )/;
function stripArticle(s){ let p=s; while(STOP_PREFIX.test(p)) p = p.replace(STOP_PREFIX,""); return p; }
// Faute de frappe tolérée : une lettre en trop, en moins, substituée,
// ou deux lettres adjacentes inversées (recieve → receive)
function offByOne(a, b){
  if(a === b) return true;
  const la = a.length, lb = b.length;
  if(la === lb){
    const diff = [];
    for(let k = 0; k < la; k++){ if(a[k] !== b[k]){ diff.push(k); if(diff.length > 2) return false; } }
    if(diff.length === 1) return true;
    return diff[1] === diff[0] + 1 && a[diff[0]] === b[diff[1]] && a[diff[1]] === b[diff[0]];
  }
  if(Math.abs(la - lb) !== 1) return false;
  const long = la > lb ? a : b, short = la > lb ? b : a;
  let i = 0, j = 0, skipped = false;
  while(i < long.length && j < short.length){
    if(long[i] === short[j]){ i++; j++; }
    else { if(skipped) return false; skipped = true; i++; }
  }
  return true;
}
// Retourne 2 = exact, 1 = faute de frappe (mots de 5 lettres et +), 0 = faux
function answerMatches(user, expected){
  const u = stripArticle(normalize(user));
  if(!u) return 0;
  let best = 0;
  expected.split("/").forEach(alt=>{
    const a = stripArticle(normalize(alt));
    if(a === u) best = 2;
    else if(best < 1 && a.length >= 5 && offByOne(a, u)) best = 1;
  });
  return best;
}

// ===== Rendu =====
const view = document.getElementById("view");
const tabs = document.querySelectorAll("nav.tabs button");
tabs.forEach(b=> b.addEventListener("click", ()=> go(b.dataset.tab)));
let current = "home";
function go(tab){
  current = tab;
  stopSpeech();
  tabs.forEach(b=>{
    const on = b.dataset.tab === tab;
    b.classList.toggle("active", on);
    if(on) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current");
  });
  window.scrollTo(0,0);
  ({home:renderHome, words:renderWordsMenu, sentences:()=>renderSentenceSession(),
    verbs:renderVerbsMenu, grammar:renderGrammar, toeic:renderToeic})[tab]();
}
function esc(s){ return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"); }

// ===== Audio : synthèse vocale du navigateur (gratuite, hors-ligne) =====
const TTS = "speechSynthesis" in window;
let ttsVoice = null;
let ttsActive = false;   // état réel (via onstart/onend) — speechSynthesis.speaking ment parfois
let ttsQueue = [];       // référence vivante aux utterances (bug Chrome : le GC peut les avaler → silence)
let ttsFailWarned = false;
function pickVoice(){
  if(!TTS) return;
  const vs = speechSynthesis.getVoices().filter(v=> /^en[-_]/i.test(v.lang));
  ttsVoice = vs.find(v=> /en[-_]US/i.test(v.lang) && /samantha|ava|jenny|aria|zira/i.test(v.name))
          || vs.find(v=> /en[-_]US/i.test(v.lang))
          || vs[0] || null;
}
if(TTS){ pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
function stopSpeech(){ if(TTS){ ttsQueue = []; ttsActive = false; speechSynthesis.cancel(); } }
function cleanForSpeech(s){
  return s
    .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, " ")
    .replace(/[«»]/g, '"');
}
// Lit un texte ; les répliques "MAN:" / "WOMAN:" prennent des voix graves/aiguës.
// onFail est appelé si aucune voix ne démarre (navigateur sans voix, aperçu qui bloque l'audio…)
function speak(text, onFail){
  if(!TTS){ if(onFail) onFail(); return; }
  if(!ttsVoice) pickVoice(); // certains navigateurs ne chargent les voix qu'après un premier geste
  const utts = [];
  cleanForSpeech(String(text)).split("\n").forEach(line=>{
    let t = line.trim(), pitch = 1;
    const m = t.match(/^(MAN|WOMAN)\s*[A-Za-z0-9 ()]*:\s*(.*)$/);
    if(m){ pitch = m[1] === "WOMAN" ? 1.25 : 0.8; t = m[2]; }
    if(!t) return;
    const u = new SpeechSynthesisUtterance(t);
    u.lang = "en-US";
    if(ttsVoice) u.voice = ttsVoice;
    u.rate = 0.95;
    u.pitch = pitch;
    u.onstart = ()=>{ ttsActive = true; };
    u.onend = u.onerror = ()=>{ if(utts.indexOf(u) === utts.length - 1) ttsActive = false; };
    utts.push(u);
  });
  if(!utts.length) return;
  ttsQueue = utts;
  const launch = ()=>{
    if(ttsQueue !== utts) return; // un stop/autre lecture est passé entre-temps
    utts.forEach(u=> speechSynthesis.speak(u));
    speechSynthesis.resume(); // Chrome : débloque un éventuel état "paused" fantôme
    // Si onstart n'a pas tiré après 3 s, rien ne joue vraiment (même si l'API prétend "speaking") :
    // file zombie → on purge, sinon tous les clics suivants ne feraient qu'annuler du silence.
    setTimeout(()=>{
      if(ttsQueue === utts && !ttsActive){ stopSpeech(); if(onFail) onFail(); }
    }, 3000);
  };
  if(speechSynthesis.speaking || speechSynthesis.pending){
    speechSynthesis.cancel(); // Chrome : speak() immédiatement après cancel() est parfois avalé → délai
    setTimeout(launch, 100);
  } else {
    launch();
  }
}
function speakFail(btn){
  btn.textContent = "🔇";
  btn.disabled = true;
  if(!ttsFailWarned){
    ttsFailWarned = true;
    alert("La synthèse vocale ne répond pas ici.\n\n• Si tu es dans l'aperçu intégré de Claude, ouvre le site dans un onglet de navigateur (menu de l'artifact → ouvrir dans une nouvelle fenêtre).\n• Sinon, vérifie que ton navigateur/système a des voix anglaises installées (Réglages > Accessibilité > Contenu énoncé sur Mac/iPhone).");
  }
}
// Branche un bouton 🔊 (élément ou id) ; masqué si le navigateur n'a pas du tout de synthèse vocale
function wireSpeakEl(b, textFn){
  if(!b) return;
  if(!TTS){ b.style.display = "none"; return; }
  b.onclick = (e)=>{
    e.stopPropagation();
    if(ttsActive || speechSynthesis.speaking) stopSpeech();
    else speak(textFn(), ()=> speakFail(b));
  };
}
function wireSpeak(id, textFn){ wireSpeakEl(document.getElementById(id), textFn); }

// ----- Lecture du jour -----
// Lien principal : la newsletter quotidienne du NYT (l'utilisatrice a un compte)
const MAIN_NEWS = {name:"NYT — Newsletters", url:"https://www.nytimes.com/newsletters", desc:"Accès à toutes les newsletters du New York Times : choisis celle du jour pour lire l'anglais authentique.", level:"Avancé"};
// Autres journaux gratuits (dans « Voir tous les journaux »)
const NEWS_SOURCES = [
  {name:"VOA Learning English", url:"https://learningenglish.voanews.com/", desc:"Articles d'actu en anglais simplifié, avec audio lu lentement.", level:"Facile"},
  {name:"News in Levels", url:"https://www.newsinlevels.com/", desc:"Chaque actu écrite en 3 niveaux de difficulté — commence au niveau 2.", level:"Facile"},
  {name:"Breaking News English", url:"https://breakingnewsenglish.com/", desc:"Mini-leçons d'actualité gratuites avec exercices, 7 niveaux.", level:"Facile"},
  {name:"Engoo Daily News", url:"https://engoo.com/app/daily-news", desc:"Un article court par jour avec le vocabulaire expliqué.", level:"Moyen"},
  {name:"BBC News", url:"https://www.bbc.com/news", desc:"Le grand journal britannique — gratuit et illimité.", level:"Avancé"},
  {name:"The Guardian", url:"https://www.theguardian.com/international", desc:"Quotidien anglais de référence, 100 % gratuit.", level:"Avancé"}
];

// ----- Tests blancs gratuits (ressources externes) -----
const TEST_RESOURCES = [
  {name:"ETS Official Sample Test", url:"https://www.ets.org/pdfs/toeic/toeic-listening-reading-sample-test.pdf", desc:"Le test officiel d'ETS — le plus proche du vrai examen.", src:"ETS"},
  {name:"Parroto", url:"https://parroto.app/exams", desc:"Tests complets au format officiel avec chronomètre et correction.", src:"Parroto"},
  {name:"TOEIC Test Pro", url:"https://estudyme.com/en/toeic-testpro/", desc:"Nombreux exercices par partie et mock tests.", src:"TOEIC Test Pro"},
  {name:"Practice Test Geeks", url:"https://practicetestgeeks.com/test-of-english-for-international-communication-toeic/", desc:"Banque de questions avec explications détaillées.", src:"Practice Test Geeks"},
  {name:"4Tests.com", url:"https://www.4tests.com/toeic", desc:"Tests gratuits classiques, idéal pour la routine.", src:"4Tests"}
];

// ----- Accueil -----
function renderHome(){
  ensureToday();
  const t = S.today;
  const nW = t.wordIds.length, nS = t.sentIds.length, nV = t.verbIds.length;
  const masteredW = Object.values(S.srsW).filter(e=>e.b>=3).length;
  const seenW = Object.keys(S.srsW).length;
  const daysActive = Object.keys(S.days).length;
  const news = MAIN_NEWS;
  const date = new Date().toLocaleDateString("fr-FR",{weekday:"long", day:"numeric", month:"long"});
  view.innerHTML = `
    <div class="card">
      <div class="row" style="justify-content:space-between">
        <div><p class="muted small" style="text-transform:capitalize">${date}</p>
        <h2 style="margin:2px 0">Ta session du jour</h2></div>
        <div class="streak" title="Jours d'affilée">🔥 ${S.streak}</div>
      </div>
      <div style="margin-top:12px">
        <div class="row" style="justify-content:space-between"><span>🃏 Vocabulaire</span><span class="small muted">${t.wDone}/${nW}</span></div>
        <div class="progressbar"><div style="width:${nW?Math.round(100*t.wDone/nW):0}%"></div></div>
      </div>
      <div style="margin-top:10px">
        <div class="row" style="justify-content:space-between"><span>✍️ Phrases</span><span class="small muted">${t.sDone}/${nS}</span></div>
        <div class="progressbar"><div style="width:${nS?Math.round(100*t.sDone/nS):0}%"></div></div>
      </div>
      <div style="margin-top:10px">
        <div class="row" style="justify-content:space-between"><span>🔄 Verbes</span><span class="small muted">${t.vDone}/${nV}</span></div>
        <div class="progressbar"><div style="width:${nV?Math.round(100*t.vDone/nV):0}%"></div></div>
      </div>
      <div class="grid3" style="margin-top:14px">
        <button class="btn" id="goW">${t.wDone>=nW?"✓ Mots terminés":"Commencer les mots"}</button>
        <button class="btn secondary" id="goS">${t.sDone>=nS?"✓ Phrases terminées":"Commencer les phrases"}</button>
        <button class="btn secondary" id="goV">${t.vDone>=nV?"✓ Verbes terminés":"Commencer les verbes"}</button>
      </div>
    </div>
    <div class="card">
      <div class="row" style="justify-content:space-around;text-align:center">
        <div class="stat"><span class="n">${masteredW}</span><span class="l">mots maîtrisés</span></div>
        <div class="stat"><span class="n">${seenW}/${WORDS.length}</span><span class="l">mots vus</span></div>
        <div class="stat"><span class="n">${daysActive}</span><span class="l">jours actifs</span></div>
      </div>
    </div>
    <div class="card">
      <h3 style="margin-top:0">📰 Ta lecture du jour</h3>
      <p><strong>${news.name}</strong> <span class="pill">${news.level}</span></p>
      <p class="small muted" style="margin-top:2px">${news.desc}</p>
      <a class="btn wide" style="text-decoration:none;margin-top:8px" href="${news.url}" target="_blank" rel="noopener">Voir les newsletters ↗</a>
      <p class="small muted" style="margin-top:8px">💡 Lis la newsletter chaque jour et note 3 mots nouveaux.</p>
      <details style="margin-top:4px">
        <summary class="small" style="cursor:pointer;color:var(--accent);font-weight:600">Voir tous les journaux gratuits</summary>
        ${NEWS_SOURCES.map(s=>`<p class="small" style="margin:8px 0 0"><a href="${s.url}" target="_blank" rel="noopener" style="color:var(--accent);font-weight:600">${s.name} ↗</a> <span class="pill">${s.level}</span><br><span class="muted">${s.desc}</span></p>`).join("")}
      </details>
      <div style="margin-top:12px;border-top:1px solid var(--line);padding-top:10px">
        <p class="small" style="font-weight:600;margin:0">📝 Mots rencontrés à traduire <span class="pill">${S.capture.length}</span></p>
        <p class="small muted" style="margin-top:2px">Note les mots inconnus croisés dans ta lecture. Quand tu veux, copie la liste et envoie-la à Claude : traduction + ajout à tes cartes.</p>
        <div class="row" style="margin-top:6px;flex-wrap:nowrap">
          <input class="quiz-input" id="capIn" style="margin-top:0;flex:1;min-width:0" placeholder="ex. reluctant" autocapitalize="off" autocomplete="off" spellcheck="false">
          <button class="btn sm" id="capAdd">Ajouter</button>
        </div>
        ${S.capture.length ? `
        <div style="margin-top:8px">
          ${S.capture.map((w,i)=>`<button class="capchip" data-i="${i}" title="Retirer de la liste">${esc(w)} ✕</button>`).join("")}
        </div>
        <div class="row" style="margin-top:8px">
          <button class="btn secondary sm" id="capCopy">📋 Copier la liste</button>
          <button class="btn secondary sm" id="capClear">🗑 Vider</button>
        </div>` : ""}
      </div>
    </div>
    <div class="card">
      <h3 style="margin-top:0">📋 Tests blancs gratuits</h3>
      <p class="small muted">Tests complets pour te préparer au vrai examen.</p>
      <div style="display:grid;gap:6px">
        ${TEST_RESOURCES.slice(0,2).map(r=>`<a href="${r.url}" target="_blank" rel="noopener" style="text-decoration:none"><button class="btn wide" style="text-align:left">📝 ${r.name}</button></a>`).join("")}
      </div>
      <details style="margin-top:8px">
        <summary class="small" style="cursor:pointer;color:var(--accent);font-weight:600">+ ${TEST_RESOURCES.length-2} autres ressources</summary>
        <div style="margin-top:8px;display:grid;gap:6px">
          ${TEST_RESOURCES.slice(2).map(r=>`<a href="${r.url}" target="_blank" rel="noopener" style="text-decoration:none"><button class="btn sm" style="text-align:left">${r.name}</button></a>`).join("")}
        </div>
      </details>
    </div>
    <div class="card flat">
      <h3 style="margin-top:0">Objectif quotidien</h3>
      <p class="small muted">Nombre de mots et de phrases par jour.</p>
      <div class="goalrow">
        ${[20,25,30].map(g=>`<button data-g="${g}" class="${S.goal===g?"on":""}">${g}</button>`).join("")}
      </div>
      <h3>Mode vocabulaire</h3>
      <p class="small muted">Cartes : le français s'affiche, appuie pour révéler l'anglais. Écrire : tape la traduction toi-même.</p>
      <div class="goalrow modeswitch">
        <button data-m="card" class="${(S.mode||"card")==="card"?"on":""}">🃏 Cartes</button>
        <button data-m="type" class="${S.mode==="type"?"on":""}">⌨️ Écrire</button>
      </div>
      <h3>Sauvegarde</h3>
      <p class="small muted">Ta progression est stockée dans CE navigateur. Exporte-la régulièrement pour ne rien perdre (changement d'appareil, cache vidé…).</p>
      <div class="goalrow">
        <button id="expBtn">💾 Exporter</button>
        <button id="impBtn">📂 Importer</button>
      </div>
      <input type="file" id="impFile" accept=".json,application/json" hidden>
    </div>
    <p class="small muted" style="text-align:center">💡 Un mot réussi revient dans 1, 3, 7, 16 puis 30 jours.<br>Rate-le et il revient dès demain — c'est la répétition espacée.</p>
  `;
  document.getElementById("goW").onclick = ()=> go("words");
  document.getElementById("goS").onclick = ()=> go("sentences");
  document.getElementById("goV").onclick = ()=> go("verbs");
  view.querySelectorAll(".goalrow button[data-g]").forEach(b=> b.onclick = ()=>{
    S.goal = Number(b.dataset.g); S.today = null; save(); renderHome();
  });
  view.querySelectorAll(".modeswitch button").forEach(b=> b.onclick = ()=>{
    S.mode = b.dataset.m; save(); renderHome();
  });
  document.getElementById("expBtn").onclick = ()=>{
    const blob = new Blob([JSON.stringify(S, null, 1)], {type:"application/json"});
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "toeic-coach-sauvegarde-" + todayStr() + ".json";
    a.click();
    setTimeout(()=> URL.revokeObjectURL(a.href), 5000);
  };
  const impFile = document.getElementById("impFile");
  document.getElementById("impBtn").onclick = ()=> impFile.click();
  impFile.onchange = ()=>{
    const f = impFile.files[0];
    if(!f) return;
    const reader = new FileReader();
    reader.onload = ()=>{
      let data;
      try{ data = JSON.parse(reader.result); }catch(e){ alert("Fichier illisible : ce n'est pas une sauvegarde TOEIC Coach."); return; }
      if(!data || typeof data !== "object" || !data.srsW || !data.days){
        alert("Ce fichier ne ressemble pas à une sauvegarde TOEIC Coach.");
        return;
      }
      if(!confirm("Remplacer ta progression actuelle par celle du fichier ?")) return;
      if(!data.hist) data.hist = {};
      S = data;
      save();
      renderHome();
    };
    reader.readAsText(f);
    impFile.value = "";
  };
  // --- Carnet de mots rencontrés pendant la lecture ---
  const capIn = document.getElementById("capIn");
  const capAdd = ()=>{
    const w = capIn.value.trim();
    if(!w) return;
    if(!S.capture.some(x=> x.toLowerCase() === w.toLowerCase())) S.capture.push(w);
    save();
    renderHome();
    const again = document.getElementById("capIn");
    again.focus();
  };
  document.getElementById("capAdd").onclick = capAdd;
  capIn.addEventListener("keydown", e=>{ if(e.key === "Enter"){ e.preventDefault(); capAdd(); } });
  view.querySelectorAll(".capchip").forEach(b=> b.onclick = ()=>{
    S.capture.splice(Number(b.dataset.i), 1);
    save();
    renderHome();
  });
  const capCopy = document.getElementById("capCopy");
  if(capCopy) capCopy.onclick = ()=>{
    const txt = "Traduis-moi ces mots et ajoute-les à mes cartes :\n" + S.capture.join("\n");
    const okUI = ()=>{ capCopy.textContent = "✓ Copié ! Colle-la à Claude"; setTimeout(()=>{ capCopy.textContent = "📋 Copier la liste"; }, 2500); };
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(txt).then(okUI, ()=> prompt("Copie cette liste :", txt));
    } else {
      prompt("Copie cette liste :", txt);
    }
  };
  const capClear = document.getElementById("capClear");
  if(capClear) capClear.onclick = ()=>{
    if(!confirm("Vider la liste de mots ? (fais-le après l'avoir envoyée à Claude)")) return;
    S.capture = [];
    save();
    renderHome();
  };
}

// ----- Session vocabulaire -----
function wordQuizUI(idx, head, onFinish){
  const w = WORDS[idx];
  const mode = S.mode || "card";
  const finish = onFinish;
  if(mode === "card"){
    view.innerHTML = head + `
      <div class="card quiz-card" id="fcard" style="cursor:pointer">
        <span class="quiz-dir">Comment dit-on en anglais… ${w.src==="toeic"?'· <span class="pill">TOEIC</span>':""}</span>
        <div class="quiz-prompt">${esc(w.fr)}</div>
        <div id="fb"><p class="muted small" style="margin-top:16px">👆 Appuie sur la carte pour voir la réponse</p></div>
        <div class="row" style="justify-content:center;margin-top:14px" id="zone"></div>
      </div>`;
    document.getElementById("bk").onclick = ()=> go("home");
    const card = document.getElementById("fcard");
    let revealed = false;
    const reveal = ()=>{
      if(revealed) return;
      revealed = true;
      card.style.cursor = "default";
      document.getElementById("fb").innerHTML = `
        <div class="answer-box neutral">
          <div class="big">${esc(w.en)} <button class="btn secondary sm" id="sayW" title="Écouter la prononciation">🔊</button></div>
          <div class="small muted">${esc(w.fr)}</div>
        </div>`;
      wireSpeak("sayW", ()=> w.en);
      document.getElementById("zone").innerHTML = `
        <button class="btn good" id="okb">✓ Je savais</button>
        <button class="btn bad" id="kob">✗ À revoir</button>`;
      document.getElementById("okb").onclick = (e)=>{ e.stopPropagation(); finish(true); };
      document.getElementById("kob").onclick = (e)=>{ e.stopPropagation(); finish(false); };
    };
    card.addEventListener("click", reveal);
  } else {
    view.innerHTML = head + `
      <div class="card quiz-card">
        <span class="quiz-dir">Traduis en anglais ${w.src==="toeic"?'· <span class="pill">TOEIC</span>':""}</span>
        <div class="quiz-prompt">${esc(w.fr)}</div>
        <input class="quiz-input" id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Ta réponse en anglais…">
        <div id="fb"></div>
        <div class="row" style="justify-content:center;margin-top:14px">
          <button class="btn" id="check">Vérifier</button>
          <button class="btn secondary" id="dunno">Je ne sais pas</button>
        </div>
      </div>`;
    document.getElementById("bk").onclick = ()=> go("home");
    const input = document.getElementById("ans");
    input.focus();
    const reveal = (ok, near)=>{
      document.getElementById("fb").innerHTML = `
        <div class="answer-box ${ok?"ok":"ko"}">
          <div>${ok ? (near ? "✅ Bon mot — mais vérifie l'orthographe :" : "✅ Correct !") : "❌ La bonne réponse :"}</div>
          <div class="big">${esc(w.en)} <button class="btn secondary sm" id="sayW" title="Écouter la prononciation">🔊</button></div>
          <div class="small muted">${esc(w.fr)} = ${esc(w.en)}</div>
        </div>`;
      wireSpeak("sayW", ()=> w.en);
      const zone = view.querySelector(".quiz-card .row");
      zone.innerHTML = ok
        ? `<button class="btn" id="next">Suivant →</button>`
        : `<button class="btn good sm" id="iknew">✓ En fait je le savais</button><button class="btn" id="next">Suivant →</button>`;
      document.getElementById("next").onclick = ()=> finish(ok);
      const ik = document.getElementById("iknew");
      if(ik) ik.onclick = ()=> finish(true);
      document.getElementById("next").focus();
    };
    const check = ()=>{ if(!input.value.trim()) return; input.disabled = true; const m = answerMatches(input.value, w.en); reveal(m > 0, m === 1); };
    document.getElementById("check").onclick = check;
    document.getElementById("dunno").onclick = ()=>{ input.disabled = true; reveal(false); };
    input.addEventListener("keydown", e=>{ if(e.key==="Enter") check(); });
  }
}

// ----- Menu Mots : Entraînement ou Liste -----
function renderWordsMenu(){
  view.innerHTML = `
    <h2>🃏 Vocabulaire</h2>
    <p class="muted">Choisis ce que tu veux faire :</p>
    <div class="grid2" style="margin-top:14px">
      <button class="btn" id="train">🎯 Entraînement quotidien</button>
      <button class="btn secondary" id="list">📋 Voir la liste (${WORDS.length} mots)</button>
    </div>`;
  document.getElementById("train").onclick = renderVocabSession;
  document.getElementById("list").onclick = renderWordsList;
}
function renderWordsList(){
  const bySource = {liste: [], toeic: []};
  WORDS.forEach((w, i)=>{ bySource[w.src].push({...w, idx:i}); });
  view.innerHTML = `
    <div class="session-head">
      <button class="back" id="bk">← Mots</button>
      <span class="count">${WORDS.length} mots</span>
    </div>
    <div class="card">
      <h3 style="margin-top:0">📋 Vocabulaire complet</h3>
      <p class="small muted">Consulte la liste avant de t'entraîner. Les verbes irréguliers sont dans l'onglet 🔄 Verbes.</p>
      ${bySource.liste.length ? `
      <h4 style="margin:12px 0 8px;color:var(--accent);font-size:.95rem">Ta liste personnelle (${bySource.liste.length})</h4>
      <div style="max-height:300px;overflow-y:auto;border:1px solid var(--line);border-radius:8px;padding:8px">
        ${bySource.liste.map(w=>`<div style="padding:6px 0;border-bottom:1px solid var(--line);font-size:.9rem"><strong>${esc(w.en)}</strong> = ${esc(w.fr)}</div>`).join("")}
      </div>` : ""}
      <h4 style="margin:12px 0 8px;color:var(--accent);font-size:.95rem">Mots TOEIC (${bySource.toeic.length})</h4>
      <div style="max-height:400px;overflow-y:auto;border:1px solid var(--line);border-radius:8px;padding:8px">
        ${bySource.toeic.map(w=>`<div style="padding:6px 0;border-bottom:1px solid var(--line);font-size:.9rem"><strong>${esc(w.en)}</strong> = ${esc(w.fr)}</div>`).join("")}
      </div>
    </div>`;
  document.getElementById("bk").onclick = renderWordsMenu;
}

function renderVocabSession(){
  ensureToday();
  const t = S.today;
  if(t.wDone >= t.wordIds.length){ return renderDone("vocabulaire", t.wOk, t.wordIds.length, "words"); }
  const idx = t.wordIds[t.wDone];
  const head = `
    <div class="session-head">
      <button class="back" id="bk">← Accueil</button>
      <span class="count">${t.wDone+1} / ${t.wordIds.length}</span>
    </div>
    <div class="progressbar"><div style="width:${Math.round(100*t.wDone/t.wordIds.length)}%"></div></div>`;
  wordQuizUI(idx, head, (ok)=>{
    srsUpdate(S.srsW, idx, ok);
    if(ok) t.wOk++;
    t.wDone++; markSessionDone();
    renderVocabSession();
  });
}

// ----- Mode illimité (après la session du jour) -----
let extraW = null;
function pickNext(pool, srs, recent){
  const t = dayNum(todayStr());
  const due = [], unseen = [];
  for(let i=0;i<pool.length;i++){
    if(recent.includes(i)) continue;
    const e = srs[i];
    if(!e) unseen.push(i);
    else if(e.d <= t) due.push(i);
  }
  let cand = due.length ? due : unseen;
  if(!cand.length){
    cand = [];
    for(let i=0;i<pool.length;i++) if(!recent.includes(i)) cand.push(i);
  }
  return cand[Math.floor(Math.random()*cand.length)];
}
function renderVocabEndless(){
  if(!extraW || extraW.date !== todayStr()) extraW = {date: todayStr(), n:0, ok:0, recent:[]};
  const idx = pickNext(WORDS, S.srsW, extraW.recent);
  const head = `
    <div class="session-head">
      <button class="back" id="bk">← Accueil</button>
      <span class="count">∞ ${extraW.n} fait${extraW.n>1?"s":""} · ✓ ${extraW.ok}</span>
    </div>`;
  wordQuizUI(idx, head, (ok)=>{
    srsUpdate(S.srsW, idx, ok);
    extraW.n++; if(ok) extraW.ok++;
    extraW.recent.push(idx);
    if(extraW.recent.length > 40) extraW.recent.shift();
    save();
    renderVocabEndless();
  });
}

// ----- Session phrases -----
function renderSentenceSession(){
  ensureToday();
  const t = S.today;
  if(t.sDone >= t.sentIds.length){ return renderDone("phrases", t.sOk, t.sentIds.length, "sentences"); }
  const idx = t.sentIds[t.sDone];
  const s = SENTENCES[idx];
  view.innerHTML = `
    <div class="session-head">
      <button class="back" id="bk">← Accueil</button>
      <span class="count">${t.sDone+1} / ${t.sentIds.length}</span>
    </div>
    <div class="progressbar"><div style="width:${Math.round(100*t.sDone/t.sentIds.length)}%"></div></div>
    <div class="card quiz-card">
      <span class="quiz-dir">Traduis en anglais · <span class="pill">${esc(TENSE_LABELS[s.t])}</span></span>
      <div class="quiz-prompt" style="font-size:1.2rem">${esc(s.fr)}</div>
      <textarea class="quiz-input" id="ans" autocapitalize="off" spellcheck="false" placeholder="Écris ta phrase en anglais…"></textarea>
      <div id="fb"></div>
      <div class="row" style="justify-content:center;margin-top:14px">
        <button class="btn" id="show">Voir la réponse</button>
      </div>
    </div>`;
  document.getElementById("bk").onclick = ()=> go("home");
  const input = document.getElementById("ans");
  input.focus();
  document.getElementById("show").onclick = ()=>{
    input.disabled = true;
    document.getElementById("fb").innerHTML = `
      <div class="answer-box neutral">
        <div class="small muted">Réponse modèle :</div>
        <div class="big">${esc(s.en)} <button class="btn secondary sm" id="sayS" title="Écouter la phrase">🔊</button></div>
      </div>
      ${s.note ? `<div class="note">💡 ${esc(s.note)}</div>` : ""}`;
    wireSpeak("sayS", ()=> s.en);
    view.querySelector(".quiz-card .row").innerHTML = `
      <button class="btn good" id="okb">✓ Réussi</button>
      <button class="btn bad" id="kob">✗ À revoir</button>`;
    const finish = (ok)=>{
      srsUpdate(S.srsS, idx, ok);
      if(ok) t.sOk++;
      t.sDone++; markSessionDone();
      renderSentenceSession();
    };
    document.getElementById("okb").onclick = ()=> finish(true);
    document.getElementById("kob").onclick = ()=> finish(false);
  };
}

function renderDone(what, ok, total, tab){
  view.innerHTML = `
    <div class="card done-banner">
      <div class="emoji">${ok/total >= .8 ? "🏆" : ok/total >= .5 ? "💪" : "📚"}</div>
      <h2>Session ${what} terminée !</h2>
      <p><strong>${ok} / ${total}</strong> du premier coup${S.streak>1?` — 🔥 ${S.streak} jours d'affilée`:""}</p>
      <p class="muted small">${tab==="words" ? "Objectif du jour atteint ! Tu peux continuer autant que tu veux — ça compte aussi pour ta progression." : "Les phrases ratées reviendront demain. Reviens demain à 17h30 pour la suite !"}</p>
      <div class="row" style="justify-content:center;margin-top:10px">
        ${tab==="words" ? `<button class="btn" id="more">🃏 Continuer — illimité</button>` : ""}
        <button class="btn secondary" id="home">Retour à l'accueil</button>
      </div>
    </div>`;
  document.getElementById("home").onclick = ()=> go("home");
  const more = document.getElementById("more");
  if(more) more.onclick = ()=> renderVocabEndless();
}

// ----- Session verbes irréguliers -----
// ----- Menu Verbes : Entraînement ou Liste -----
function renderVerbsMenu(){
  view.innerHTML = `
    <h2>🔄 Verbes irréguliers</h2>
    <p class="muted">Choisis ce que tu veux faire :</p>
    <div class="grid2" style="margin-top:14px">
      <button class="btn" id="train">🎯 Entraînement quotidien</button>
      <button class="btn secondary" id="list">📋 Voir la liste (${VERBS.length} verbes)</button>
    </div>`;
  document.getElementById("train").onclick = renderVerbSession;
  document.getElementById("list").onclick = renderVerbsList;
}
function renderVerbsList(){
  view.innerHTML = `
    <div class="session-head">
      <button class="back" id="bk">← Verbes</button>
      <span class="count">${VERBS.length} verbes</span>
    </div>
    <div class="card">
      <h3 style="margin-top:0">📋 Verbes irréguliers complets</h3>
      <p class="small muted">Consulte la liste avant de t'entraîner. Infinitif | Prétérit | Participe passé.</p>
      <div style="max-height:500px;overflow-y:auto;border:1px solid var(--line);border-radius:8px;padding:8px">
        ${VERBS.map(v=>`<div style="padding:6px 0;border-bottom:1px solid var(--line);font-size:.9rem"><strong>${esc(v.base)}</strong> — ${esc(v.past)} — ${esc(v.participle)} <span class="small muted">(${esc(v.fr)})</span></div>`).join("")}
      </div>
    </div>`;
  document.getElementById("bk").onclick = renderVerbsMenu;
}

function renderVerbSession(){
  ensureToday();
  const t = S.today;
  if(t.vDone >= t.verbIds.length){ return renderDone("verbes irréguliers", t.vOk, t.verbIds.length, "verbs"); }
  const idx = t.verbIds[t.vDone];
  const v = VERBS[idx];
  view.innerHTML = `
    <div class="session-head">
      <button class="back" id="bk">← Accueil</button>
      <span class="count">${t.vDone+1} / ${t.verbIds.length}</span>
    </div>
    <div class="progressbar"><div style="width:${Math.round(100*t.vDone/t.verbIds.length)}%"></div></div>
    <div class="card quiz-card" id="vcard" style="cursor:pointer">
      <span class="quiz-dir">Conjugaison · <span class="pill">Verbes</span></span>
      <div class="quiz-prompt">${esc(v.fr)}</div>
      <div id="fb"><p class="muted small" style="margin-top:16px">👆 Appuie sur la carte pour voir la réponse</p></div>
      <div class="row" style="justify-content:center;margin-top:14px" id="zone"></div>
    </div>`;
  document.getElementById("bk").onclick = ()=> go("home");
  const card = document.getElementById("vcard");
  let revealed = false;
  const reveal = ()=>{
    if(revealed) return;
    revealed = true;
    card.style.cursor = "default";
    const formStr = `<strong>${esc(v.base)}</strong> — ${esc(v.past)} — ${esc(v.participle)}`;
    document.getElementById("fb").innerHTML = `
      <div class="answer-box neutral">
        <div class="small muted">Infinitif | Prétérit | Participe passé</div>
        <div class="big">${formStr} <button class="btn secondary sm" id="sayV" title="Écouter">🔊</button></div>
        <div class="small muted">${esc(v.fr)}</div>
      </div>`;
    wireSpeak("sayV", ()=> `${v.base}. ${v.past}. ${v.participle}`);
    document.getElementById("zone").innerHTML = `
      <button class="btn good" id="okb">✓ Je savais</button>
      <button class="btn bad" id="kob">✗ À revoir</button>`;
    const finish = (ok)=>{
      srsUpdate(S.srsV, idx, ok);
      if(ok) t.vOk++;
      t.vDone++; markSessionDone();
      renderVerbSession();
    };
    document.getElementById("okb").onclick = (e)=>{ e.stopPropagation(); finish(true); };
    document.getElementById("kob").onclick = (e)=>{ e.stopPropagation(); finish(false); };
  };
  card.addEventListener("click", reveal);
}

// ----- Grammaire -----
// Tirage équilibré par thème (sinon le présent simple, sur-représenté dans la banque, écrase le quiz)
function pickBalanced(pool, n){
  const groups = {};
  pool.forEach(q=>{ (groups[q.t] = groups[q.t] || []).push(q); });
  const lists = shuffle(Object.values(groups).map(g=> shuffle(g, Math.random)), Math.random);
  const out = [];
  let k = 0;
  while(out.length < n && lists.some(l=> l.length)){
    const l = lists[k % lists.length];
    if(l.length) out.push(l.pop());
    k++;
  }
  return shuffle(out, Math.random);
}
function renderGrammar(){
  view.innerHTML = `
    <h2>📖 Grammaire — les temps de l'anglais</h2>
    <p class="muted small">Chaque leçon : formation, usage, pièges des francophones, exemples — puis entraîne-toi dessus.</p>
    <div class="lesson-list">
      ${LESSONS.map(l=>`<button data-id="${l.id}" aria-label="${esc(l.title)}"><span>${esc(l.title)}</span><span class="arrow" aria-hidden="true">›</span></button>`).join("")}
    </div>
    <div class="card flat" style="margin-top:16px">
      <h3 style="margin-top:0">Quiz mélangé</h3>
      <p class="small muted">20 questions au hasard sur tous les temps.</p>
      <button class="btn wide" id="mix">Lancer le quiz mélangé</button>
    </div>`;
  view.querySelectorAll(".lesson-list button").forEach(b=> b.onclick = ()=> renderLesson(b.dataset.id));
  document.getElementById("mix").onclick = ()=> renderMCQ(pickBalanced(GRAMMAR_QUIZ, 20), "Quiz mélangé", renderGrammar, {histKey:"gmix"});
}
function renderLesson(id){
  const l = LESSONS.find(x=>x.id===id);
  const quiz = GRAMMAR_QUIZ.filter(q=>q.t===id);
  // Formation : soit des sections structurées (tableaux), soit une simple phrase
  const formationHtml = Array.isArray(l.form)
    ? l.form.map(sec=>`
        <div class="form-sec">
          <h4>${esc(sec.t)}</h4>
          ${sec.s ? `<p class="struct">${esc(sec.s)}</p>` : ""}
          <div class="form-table-wrap"><table class="form">
            ${sec.rows.map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join("")}</tr>`).join("")}
          </table></div>
        </div>`).join("")
    : `<p style="white-space:pre-wrap;word-break:break-word">${esc(l.form)}</p>`;

  view.innerHTML = `
    <button class="back" id="bk">← Grammaire</button>
    <h2>${esc(l.title)}</h2>
    <div class="card"><h3 style="margin-top:0">🔧 Formation</h3>${formationHtml}</div>
    <div class="card"><h3 style="margin-top:0">🎯 Quand l'utiliser</h3>
      <ul class="clean">${l.usage.map(u=>`<li>${esc(u)}</li>`).join("")}</ul></div>
    <div class="card"><h3 style="margin-top:0">⚠️ Pièges classiques (francophones)</h3>
      ${l.mistakes.map(m=>`<div class="mistake">${esc(m)}</div>`).join("")}</div>
    <div class="card"><h3 style="margin-top:0">📝 Exemples</h3>
      ${l.examples.map((e,k)=>`<div class="example"><div class="en">${esc(e.en)} <button class="btn secondary sm exsay" data-k="${k}" title="Écouter">🔊</button></div><div class="fr">${esc(e.fr)}</div></div>`).join("")}</div>
    ${quiz.length?`<button class="btn wide" id="train">S'entraîner — ${Math.min(quiz.length,15)} questions au hasard${quiz.length>15?` (banque de ${quiz.length})`:""}${histNote("g_"+id)}</button>`:""}
    ${id==="ps"?`<button class="btn secondary wide" id="drill" style="margin-top:8px">⚡ Drill de conjugaison — tape toi-même la réponse${histNote("g_ps_drill")}</button>`:id==="past"?`<button class="btn secondary wide" id="drill" style="margin-top:8px">⚡ Drill de conjugaison — tape toi-même la réponse${histNote("g_past_drill")}</button>`:""}`;
  document.getElementById("bk").onclick = renderGrammar;
  view.querySelectorAll(".exsay").forEach(b=> wireSpeakEl(b, ()=> l.examples[Number(b.dataset.k)].en));
  const tr = document.getElementById("train");
  if(tr) tr.onclick = ()=> renderMCQ(shuffle(quiz, Math.random).slice(0,15), l.title, ()=>renderLesson(id), {histKey:"g_"+id});
  const dr = document.getElementById("drill");
  if(dr) {
    if(id === "ps") dr.onclick = ()=> renderDrill(DRILL_PS, "Drill — Présent simple", ()=>renderLesson(id), "g_ps_drill");
    else if(id === "past") dr.onclick = ()=> renderDrill(DRILL_PAST, "Drill — Prétérit", ()=>renderLesson(id), "g_past_drill");
  }
}

// ----- Moteur QCM (grammaire + TOEIC) -----
// opts : {timed:bool → chrono 20s/question, histKey:string → historique des scores, keepOrder:bool → ne pas remélanger (passages)}
function renderMCQ(questions, title, onExit, opts){
  opts = opts || {};
  let i = 0, score = 0, qTimer = null;
  const t0 = Date.now();
  const stopTimer = ()=>{ if(qTimer){ clearInterval(qTimer); qTimer = null; } };
  const exit = ()=>{ stopTimer(); stopSpeech(); onExit(); };
  const step = ()=>{
    stopTimer();
    stopSpeech();
    if(i >= questions.length){
      const secs = Math.round((Date.now()-t0)/1000);
      let histLine = "";
      if(opts.histKey){
        const h = S.hist[opts.histKey] = S.hist[opts.histKey] || [];
        h.push({d: todayStr(), ok: score, total: questions.length});
        if(h.length > 30) h.shift();
        save();
        const best = h.reduce((m,x)=> x.ok/x.total > m.ok/m.total ? x : m, h[0]);
        histLine = `<p class="small muted">📈 Session n°${h.length} · record : ${best.ok}/${best.total}</p>`;
      }
      view.innerHTML = `
        <div class="card done-banner">
          <div class="emoji">${score/questions.length >= .8 ? "🏆" : score/questions.length >= .5 ? "💪" : "📚"}</div>
          <h2>${esc(title)} — terminé</h2>
          <p><strong>${score} / ${questions.length}</strong>${opts.timed?` · ⏱ ${Math.floor(secs/60)}m${String(secs%60).padStart(2,"0")}s (vise ~20s/question)`:""}</p>
          ${histLine}
          <div class="row" style="justify-content:center;margin-top:10px">
            <button class="btn" id="again">Recommencer</button>
            <button class="btn secondary" id="exit">Retour</button>
          </div>
        </div>`;
      document.getElementById("again").onclick = ()=> renderMCQ(opts.keepOrder ? questions : shuffle(questions, Math.random), title, onExit, opts);
      document.getElementById("exit").onclick = exit;
      return;
    }
    const q = questions[i];
    // Les choix sont mélangés à l'affichage pour éviter tout biais de position
    const order = shuffle(q.c.map((_, k)=> k), Math.random);
    view.innerHTML = `
      <div class="session-head">
        <button class="back" id="bk">← Quitter</button>
        <span class="row" style="gap:8px">
          ${opts.timed ? `<span class="pill time" id="qtime">20s</span>` : ""}
          <span class="count">${i+1} / ${questions.length} · ✓ ${score}</span>
        </span>
      </div>
      <div class="progressbar"><div style="width:${Math.round(100*i/questions.length)}%"></div></div>
      ${q.p && opts.listen ? `<div class="row" style="margin:10px 0 0"><button class="btn secondary sm" id="sayQ">🔊 Écouter ${opts.listen==="p4"?"l'annonce":"la conversation"}</button></div>` : ""}
      ${q.p ? `<div class="card passage">${esc(q.p)}</div>` : ""}
      <div class="card">
        <p style="font-size:1.08rem;font-weight:600">${esc(q.q)}</p>
        ${!q.p && opts.listen==="p2" ? `<div class="row" style="justify-content:center;margin:4px 0 8px"><button class="btn secondary sm" id="sayQ">🔊 Écouter la question et les réponses</button></div>` : ""}
        <div class="choices">
          ${order.map((oi, pos)=>`<button data-i="${oi}">${"ABCD"[pos]}. ${esc(q.c[oi])}</button>`).join("")}
        </div>
        <div id="fb"></div>
      </div>`;
    document.getElementById("bk").onclick = exit;
    if(opts.listen === "p2"){
      wireSpeak("sayQ", ()=> q.q.replace(/^🎧\s*«\s*/, "").replace(/\s*»\s*$/, "")
        + "\n" + order.map((oi, pos)=> "ABCD"[pos] + ". " + q.c[oi]).join("\n"));
    } else if(opts.listen){
      wireSpeak("sayQ", ()=> q.p);
    }
    if(opts.timed){
      let left = 20;
      const el = document.getElementById("qtime");
      qTimer = setInterval(()=>{
        left--;
        if(left > 0){ el.textContent = left + "s"; if(left <= 5) el.classList.add("warn"); }
        else { el.textContent = "+" + (-left) + "s"; el.classList.add("warn"); }
      }, 1000);
    }
    const btns = view.querySelectorAll(".choices button");
    btns.forEach(b=> b.onclick = ()=>{
      stopTimer();
      stopSpeech();
      const ci = Number(b.dataset.i);
      const ok = ci === q.a;
      if(ok) score++;
      btns.forEach(x=>{ const oi = Number(x.dataset.i); x.disabled = true; if(oi===q.a) x.classList.add("correct"); else if(oi===ci) x.classList.add("wrong"); });
      document.getElementById("fb").innerHTML = `
        ${q.e?`<div class="note">💡 ${esc(q.e)}</div>`:""}
        <div class="row" style="justify-content:center;margin-top:12px"><button class="btn" id="next">Suivant →</button></div>`;
      const nx = document.getElementById("next");
      nx.focus();
      nx.onclick = ()=>{ i++; step(); };
    });
  };
  step();
}

// ----- Drill : taper soi-même la forme correcte (production, pas reconnaissance) -----
function drillNorm(s){
  return s.toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, " ").trim();
}
function renderDrill(items, title, onExit, histKey){
  const session = shuffle(items, Math.random).slice(0, 12);
  let i = 0, score = 0;
  const exit = ()=>{ stopSpeech(); onExit(); };
  const step = ()=>{
    stopSpeech();
    if(i >= session.length){
      let histLine = "";
      if(histKey){
        const h = S.hist[histKey] = S.hist[histKey] || [];
        h.push({d: todayStr(), ok: score, total: session.length});
        if(h.length > 30) h.shift();
        save();
        const best = h.reduce((m,x)=> x.ok/x.total > m.ok/m.total ? x : m, h[0]);
        histLine = `<p class="small muted">📈 Session n°${h.length} · record : ${best.ok}/${best.total}</p>`;
      }
      view.innerHTML = `
        <div class="card done-banner">
          <div class="emoji">${score/session.length >= .8 ? "🏆" : score/session.length >= .5 ? "💪" : "📚"}</div>
          <h2>${esc(title)} — terminé</h2>
          <p><strong>${score} / ${session.length}</strong></p>
          ${histLine}
          <p class="muted small">Ici il faut PRODUIRE la forme, pas juste la reconnaître — c'est comme ça qu'on ancre le réflexe.</p>
          <div class="row" style="justify-content:center;margin-top:10px">
            <button class="btn" id="again">Recommencer (nouveau tirage)</button>
            <button class="btn secondary" id="exit">Retour</button>
          </div>
        </div>`;
      document.getElementById("again").onclick = ()=> renderDrill(items, title, onExit, histKey);
      document.getElementById("exit").onclick = exit;
      return;
    }
    const d = session[i];
    view.innerHTML = `
      <div class="session-head">
        <button class="back" id="bk">← Quitter</button>
        <span class="count">${i+1} / ${session.length} · ✓ ${score}</span>
      </div>
      <div class="progressbar"><div style="width:${Math.round(100*i/session.length)}%"></div></div>
      <div class="card quiz-card">
        <span class="quiz-dir">⚡ Drill — tape la forme correcte</span>
        <div class="quiz-prompt" style="font-size:1.2rem">${esc(d.q)}</div>
        <input class="quiz-input" id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Ta réponse…">
        <div id="fb"></div>
        <div class="row" style="justify-content:center;margin-top:14px">
          <button class="btn" id="check">Vérifier</button>
          <button class="btn secondary" id="dunno">Je ne sais pas</button>
        </div>
      </div>`;
    document.getElementById("bk").onclick = exit;
    const input = document.getElementById("ans");
    input.focus();
    const alts = d.a.split(" / ");
    const reveal = (ok)=>{
      if(ok) score++;
      const full = d.q.replace("___", alts[0]).replace(/\s*\(.*?\)\s*/g, " ").replace(/\s+/g, " ").trim();
      document.getElementById("fb").innerHTML = `
        <div class="answer-box ${ok?"ok":"ko"}">
          <div>${ok ? "✅ Correct !" : "❌ La bonne réponse :"}</div>
          <div class="big">${esc(alts[0])} <button class="btn secondary sm" id="sayD" title="Écouter">🔊</button></div>
          <div class="small muted">${esc(full)}</div>
        </div>
        ${d.e ? `<div class="note">💡 ${esc(d.e)}</div>` : ""}`;
      wireSpeak("sayD", ()=> full);
      view.querySelector(".quiz-card .row").innerHTML = `<button class="btn" id="next">Suivant →</button>`;
      const nx = document.getElementById("next");
      nx.focus();
      nx.onclick = ()=>{ i++; step(); };
    };
    const check = ()=>{
      if(!input.value.trim()) return;
      input.disabled = true;
      reveal(alts.some(a=> drillNorm(a) === drillNorm(input.value)));
    };
    document.getElementById("check").onclick = check;
    document.getElementById("dunno").onclick = ()=>{ input.disabled = true; reveal(false); };
    input.addEventListener("keydown", e=>{ if(e.key === "Enter") check(); });
  };
  step();
}

// ----- TOEIC -----
function histNote(key){
  const h = (S.hist || {})[key];
  if(!h || !h.length) return "";
  const last = h[h.length - 1];
  return ` · <span class="histnote">dernier : ${last.ok}/${last.total}</span>`;
}
function renderToeic(){
  view.innerHTML = `
    <h2>🎯 Objectif TOEIC</h2>
    <div class="card">
      <p style="margin-top:0">${esc(TOEIC_INFO.intro)}</p>
      <div class="row" style="justify-content:space-around;text-align:center;margin-top:8px">
        <div class="stat"><span class="n">200</span><span class="l">questions</span></div>
        <div class="stat"><span class="n">2h</span><span class="l">durée</span></div>
        <div class="stat"><span class="n">990</span><span class="l">score max</span></div>
      </div>
    </div>
    <h3>Les 7 parties de l'examen</h3>
    ${TOEIC_INFO.parts.map(p=>`
      <details class="part">
        <summary><span>${esc(p.name)}</span><span class="pill">${esc(p.n)}</span></summary>
        <div class="body"><p>${esc(p.desc)}</p><div class="note">💡 ${esc(p.tip)}</div></div>
      </details>`).join("")}
    <h3>Entraînement type annales</h3>
    <p class="small muted">Questions originales au format exact de l'examen. Pour les parties Listening (2, 3, 4), appuie sur 🔊 pour ÉCOUTER l'audio comme au vrai examen — le script reste affiché pour vérifier ce que tu as compris.</p>
    <div class="card flat">
      <div class="trainrow"><div><strong>Part 2 — Question-Response</strong><br><span class="small muted">${TOEIC_P2.length} questions · 3 choix, comme à l'examen${histNote("p2")}</span></div><button class="btn sm" data-tr="p2">Go</button></div>
      <div class="trainrow"><div><strong>Part 3 — Conversations</strong><br><span class="small muted">${TOEIC_P3.length} dialogues · ${flattenPassages(TOEIC_P3).length} questions (dont « Look at the graphic »)${histNote("p3")}</span></div><button class="btn sm" data-tr="p3">Go</button></div>
      <div class="trainrow"><div><strong>Part 4 — Talks</strong><br><span class="small muted">${TOEIC_P4.length} annonces · ${flattenPassages(TOEIC_P4).length} questions${histNote("p4")}</span></div><button class="btn sm" data-tr="p4">Go</button></div>
      <div class="trainrow"><div><strong>Part 5 — Incomplete Sentences</strong><br><span class="small muted">20 questions au hasard (sur ${TOEIC_P5.length}) · chronométré${histNote("p5")}</span></div><button class="btn sm" data-tr="p5">Go</button></div>
      <div class="trainrow"><div><strong>Part 6 — Text Completion</strong><br><span class="small muted">${TOEIC_P6.length} textes à trous · ${flattenPassages(TOEIC_P6).length} questions${histNote("p6")}</span></div><button class="btn sm" data-tr="p6">Go</button></div>
      <div class="trainrow"><div><strong>Part 7 — Reading</strong><br><span class="small muted">${TOEIC_P7.length} documents · ${flattenPassages(TOEIC_P7).length} questions (dont double document)${histNote("p7")}</span></div><button class="btn sm" data-tr="p7">Go</button></div>
    </div>
    <h3>Stratégie & conseils</h3>
    <div class="card"><ul class="clean">${TOEIC_INFO.strategy.map(s=>`<li>${esc(s)}</li>`).join("")}</ul></div>`;
  const launch = {
    p2: ()=> renderMCQ(shuffle(TOEIC_P2, Math.random), "Part 2 — Question-Response", renderToeic, {histKey:"p2", listen:"p2"}),
    p3: ()=> renderMCQ(flattenPassages(shuffle(TOEIC_P3, Math.random)), "Part 3 — Conversations", renderToeic, {histKey:"p3", keepOrder:true, listen:"p3"}),
    p4: ()=> renderMCQ(flattenPassages(shuffle(TOEIC_P4, Math.random)), "Part 4 — Talks", renderToeic, {histKey:"p4", keepOrder:true, listen:"p4"}),
    p5: ()=> renderMCQ(shuffle(TOEIC_P5, Math.random).slice(0,20), "Part 5 — Mini-test", renderToeic, {histKey:"p5", timed:true}),
    p6: ()=> renderMCQ(flattenPassages(shuffle(TOEIC_P6, Math.random)), "Part 6 — Text Completion", renderToeic, {histKey:"p6", keepOrder:true}),
    p7: ()=> renderMCQ(flattenPassages(shuffle(TOEIC_P7, Math.random)), "Part 7 — Reading", renderToeic, {histKey:"p7", keepOrder:true})
  };
  view.querySelectorAll("[data-tr]").forEach(b=> b.onclick = launch[b.dataset.tr]);
}

// ===== Démarrage =====
ensureToday();
go("home");
