"use strict";
/* Banco de estudio FP II · Logroño
 *
 * Secciones:
 *   1. Utilidades
 *   2. Markdown seguro (solo DOM)
 *   3. Estado, almacenamiento y carga del pack
 *   4. Progreso y estadísticas
 *   5. Sesiones y cronómetro
 *   6. Diálogos y avisos
 *   7. Cabecera y rutas
 *   8. Piezas de vista compartidas
 *   9. Vistas
 *  10. Vistas de sesión
 *  11. Teclado
 *  12. Arranque
 */

/* ============ 1. Utilidades ============ */
function $(id) {
  return document.getElementById(id);
}

function h(tag, attrs) {
  var e = document.createElement(tag);
  if (attrs) {
    for (var k in attrs) {
      var v = attrs[k];
      if (v === null || v === undefined || v === false) continue;
      if (k === "class") e.className = v;
      else if (k === "text") e.textContent = v;
      else if (k.slice(0, 2) === "on") e.addEventListener(k.slice(2), v);
      else if (k === "value") e.value = v;
      else if (k === "checked") e.checked = !!v;
      else e.setAttribute(k, v === true ? "" : v);
    }
  }
  for (var i = 2; i < arguments.length; i++) add(e, arguments[i]);
  return e;
}

function add(e, c) {
  if (c === null || c === undefined || c === false) return;
  if (Array.isArray(c)) {
    c.forEach(function (x) { add(e, x); });
    return;
  }
  e.appendChild(typeof c === "string" || typeof c === "number" ? document.createTextNode(String(c)) : c);
}

function lsGet(k) {
  try {
    var s = localStorage.getItem(k);
    return s ? JSON.parse(s) : null;
  } catch (e) {
    return null;
  }
}

function lsSet(k, v) {
  try {
    if (v === null) localStorage.removeItem(k);
    else localStorage.setItem(k, JSON.stringify(v));
    return true;
  } catch (e) {
    return false;
  }
}

function shuffle(a) {
  a = a.slice();
  for (var i = a.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var t = a[i];
    a[i] = a[j];
    a[j] = t;
  }
  return a;
}

function pct(c, t) {
  return t ? Math.round(100 * c / t) : 0;
}

function fmtTime(s) {
  s = Math.max(0, Math.round(s));
  var m = Math.floor(s / 60);
  var r = s % 60;
  return (m < 10 ? "0" : "") + m + ":" + (r < 10 ? "0" : "") + r;
}

function fmtDate(iso) {
  try {
    var d = new Date(iso);
    return d.toLocaleDateString("es-ES", { day: "numeric", month: "short" }) + " " +
      d.toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" });
  } catch (e) {
    return iso;
  }
}

function fmtDay(iso) {
  try {
    return new Date(iso + "T12:00:00").toLocaleDateString("es-ES", { day: "numeric", month: "short" });
  } catch (e) {
    return iso;
  }
}

function today() {
  var d = new Date();
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}

/* El banco solo tiene cuatro opciones y una respuesta correcta. */
function letters(i) {
  return "ABCD".charAt(i);
}

function sameSet(a, b) {
  if (!a || !b || a.length !== b.length) return false;
  return a.slice().sort().join() === b.slice().sort().join();
}

function uid(p) {
  return (p || "u") + "-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

/* ============ 2. Markdown seguro ============ */
function inline(s) {
  var frag = document.createDocumentFragment();
  var re = /(\*\*[^*]+\*\*|\*[^*\s][^*]*\*|`[^`]+`|\[[^\]]+\]\((https?:\/\/[^)\s]+)\))/g;
  var last = 0;
  var m;
  while ((m = re.exec(s))) {
    if (m.index > last) frag.appendChild(document.createTextNode(s.slice(last, m.index)));
    var t = m[0];
    if (t.slice(0, 2) === "**") frag.appendChild(h("strong", { text: t.slice(2, -2) }));
    else if (t.charAt(0) === "*") frag.appendChild(h("em", { text: t.slice(1, -1) }));
    else if (t.charAt(0) === "`") frag.appendChild(h("code", { text: t.slice(1, -1) }));
    else {
      var lm = t.match(/^\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)$/);
      frag.appendChild(document.createTextNode(lm[1] + " (" + lm[2] + ")"));
    }
    last = re.lastIndex;
  }
  if (last < s.length) frag.appendChild(document.createTextNode(s.slice(last)));
  return frag;
}

function md(text) {
  var root = h("div", { class: "md" });
  var lines = String(text || "").replace(/\r/g, "").split("\n");
  var i = 0;
  function isBlock(l) {
    return /^(#{1,4})\s/.test(l) || /^\s*\|/.test(l) || /^\s*([-*]|\d+\.)\s+/.test(l);
  }
  while (i < lines.length) {
    var line = lines[i];
    if (!line.trim()) { i++; continue; }
    var m = line.match(/^\s*(#{1,4})\s+(.*)$/);
    if (m) {
      root.appendChild(h(m[1].length <= 2 ? "h3" : "h4", {}, inline(m[2])));
      i++;
      continue;
    }
    if (/^\s*\|/.test(line)) {
      var rows = [];
      while (i < lines.length && /^\s*\|/.test(lines[i])) { rows.push(lines[i]); i++; }
      var cells = rows.map(function (r) {
        return r.trim().replace(/^\||\|$/g, "").split("|").map(function (c) { return c.trim(); });
      });
      var head = cells[0];
      var body = cells.slice(1).filter(function (r) {
        return !r.every(function (c) { return /^:?-{2,}:?$/.test(c); });
      });
      var tb = h("table", {},
        h("thead", {}, h("tr", {}, head.map(function (c) { return h("th", {}, inline(c)); }))),
        h("tbody", {}, body.map(function (r) {
          return h("tr", {}, r.map(function (c) { return h("td", {}, inline(c)); }));
        })));
      root.appendChild(h("div", { class: "table-scroll" }, tb));
      continue;
    }
    var lm = line.match(/^\s*([-*]|\d+\.)\s+(.*)$/);
    if (lm) {
      var ordered = /\d/.test(lm[1]);
      var list = h(ordered ? "ol" : "ul");
      var li = null;
      while (i < lines.length) {
        var l = lines[i];
        var mm = l.match(/^\s*([-*]|\d+\.)\s+(.*)$/);
        if (mm && (/^\d/.test(mm[1]) === ordered)) {
          li = h("li", {}, inline(mm[2]));
          list.appendChild(li);
          i++;
        } else if (l.trim() && /^\s{2,}/.test(l) && li && !mm) {
          li.appendChild(document.createTextNode(" "));
          li.appendChild(inline(l.trim()));
          i++;
        } else break;
      }
      root.appendChild(list);
      continue;
    }
    var para = [];
    while (i < lines.length && lines[i].trim() && !isBlock(lines[i])) { para.push(lines[i].trim()); i++; }
    root.appendChild(h("p", {}, inline(para.join(" "))));
  }
  return root;
}

/* ============ 3. Estado y almacenamiento ============ */
var PACK_ID = "oposicion-fp2";
var PACK_FILE = "packs/oposicion-fp2.json";
var PACK_FORMAT = "oposicion-pack/1";
var LS_PROGRESS = "oposicion-fp2:progreso";
var LS_SESSION = "oposicion-fp2:sesion";
var TITLE = document.title;
var VIEWS = [["inicio", "Inicio"], ["plan", "Plan"], ["guia", "Guía"], ["practicar", "Practicar"],
  ["simulacros", "Simulacros"], ["banco", "Banco"], ["tarjetas", "Tarjetas"], ["ajustes", "Ajustes"]];

var S = {
  pack: null,
  prog: null,
  Q: [],
  QI: Object.create(null),
  session: null,
  result: null,
  sets: [],
  inSets: new Set(),
  view: "inicio",
  avisoGuardado: false,
  ui: {
    guideSec: null,
    guideQ: "",
    cueD: "ALL",
    bank: { q: "", d: "ALL", s: "ALL", st: "ALL", shown: 30, open: {} },
    practice: { d: "ALL", topic: "ALL", sets: null, count: "20", order: "smart" },
    custom: { n: null, sets: null, unseen: false },
    cards: { d: "ALL", flip: false, idx: 0, order: null },
    reviewFilter: "wrong"
  }
};

function blankProgress() {
  return { v: 1, examDate: "", attempts: [], q: {}, review: [], marks: [], notes: {}, plan: {}, userTasks: [], userGuide: [], cards: {} };
}

/* Normaliza el progreso guardado: si un campo tiene otra forma, se descarta
 * solo ese campo en vez de romper la carga de todo el material. */
function normalizeProgress(raw) {
  var p = blankProgress();
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return { prog: p, reparado: raw !== null && raw !== undefined };
  var reparado = false;
  if (typeof raw.examDate === "string") p.examDate = raw.examDate;
  ["attempts", "review", "marks", "userTasks", "userGuide"].forEach(function (k) {
    if (Array.isArray(raw[k])) p[k] = raw[k];
    else if (raw[k] !== undefined) reparado = true;
  });
  ["q", "notes", "plan", "cards"].forEach(function (k) {
    if (raw[k] && typeof raw[k] === "object" && !Array.isArray(raw[k])) p[k] = raw[k];
    else if (raw[k] !== undefined) reparado = true;
  });
  p.review = p.review.filter(function (id) { return typeof id === "string"; });
  p.marks = p.marks.filter(function (id) { return typeof id === "string"; });
  return { prog: p, reparado: reparado };
}

function saveProg() {
  if (!lsSet(LS_PROGRESS, S.prog) && !S.avisoGuardado) {
    S.avisoGuardado = true;
    toast("No se pudo guardar el progreso en este navegador (almacenamiento lleno o modo privado).");
  }
}

function exam() {
  return Object.assign({ questions: 75, minutes: 80, reserve: 5, pass: 50, target: 70 }, S.pack.exam);
}

/* Preguntas que puntúan en un simulacro: salen del propio pack. */
function scoredCount() {
  var e = exam();
  return Math.max(0, e.questions - (e.reserve || 0));
}

function domains() {
  return S.pack.domains || [];
}

function DN(k) {
  var d = domains().find(function (x) { return x.k === k; });
  return d ? d.n : k;
}

function topics() {
  if (Array.isArray(S.pack.topics)) return S.pack.topics;
  var found = new Map();
  S.Q.forEach(function (q) {
    if (typeof q.t === "string" && q.t && !found.has(q.d + "|" + q.t))
      found.set(q.d + "|" + q.t, { k: q.t, n: q.t, d: q.d });
  });
  return Array.from(found.values());
}

function topicLabel(topic) {
  return topic.k === topic.n ? topic.n : topic.k + " · " + topic.n;
}

function topicMatches(q, topic) {
  return q.d === topic.d && (q.t === topic.k || q.t === topic.n);
}

function setLabel(n) {
  var s = S.sets.find(function (x) { return x.n === n; });
  return s ? s.label : "Simulacro " + n;
}

function setIds(n) {
  var s = S.sets.find(function (x) { return x.n === n; });
  return s ? s.ids : [];
}

function practiceSetsDefault() {
  return S.sets.filter(function (x) { return !x.reserved; }).map(function (x) { return x.n; });
}

function poolFromSets(selected) {
  var chosen = new Set(selected.flatMap(setIds));
  return S.Q.filter(function (q) { return chosen.has(q.id) || !S.inSets.has(q.id); });
}

function loadSavedSession() {
  var saved = lsGet(LS_SESSION);
  if (saved && Array.isArray(saved.qids) && saved.qids.length &&
      saved.qids.every(function (id) { return S.QI[id]; }) &&
      saved.qids.length <= S.Q.length && saved.order && typeof saved.order === "object") {
    return saved;
  }
  return null;
}

async function readJson(path) {
  var r = await fetch(path, { mode: "same-origin" });
  if (!r.ok) throw new Error("No se pudo cargar " + path);
  return r.json();
}

async function boot() {
  renderHeader();
  var errorMaterial = null;
  try {
    var index = await readJson("packs/index.json");
    if (!Array.isArray(index) || !index.some(function (x) { return x.id === PACK_ID && x.file === PACK_FILE; })) {
      throw new Error("Falta el material de estudio");
    }
    var pack = await readJson(PACK_FILE);
    if (pack.format !== PACK_FORMAT || pack.id !== PACK_ID || !Array.isArray(pack.questions) || !pack.questions.length ||
        !pack.exam || !Number.isInteger(pack.exam.questions) || !Number.isInteger(pack.exam.reserve)) {
      throw new Error("Material no válido");
    }
    S.pack = pack;
    S.Q = pack.questions;
    S.Q.forEach(function (q) { S.QI[q.id] = q; });
    S.sets = (pack.sets || []).map(function (set) {
      var ids = Array.isArray(set.questionIds) ? set.questionIds : S.Q.filter(function (q) { return q.s === set.n; }).map(function (q) { return q.id; });
      return Object.assign({}, set, { ids: Array.from(new Set(ids)).filter(function (id) { return S.QI[id]; }) });
    }).filter(function (set) { return set.ids.length; });
    S.inSets = new Set(S.sets.flatMap(function (set) { return set.ids; }));
  } catch (e) {
    errorMaterial = e;
  }
  if (errorMaterial) {
    S.pack = null;
    renderHeader();
    $("view").replaceChildren(h("section", { class: "panel stack" },
      h("h2", { text: "No se pudo cargar el material de estudio" }),
      h("p", { class: "muted", text: "Comprueba que la app se sirve por HTTP y que están publicados los archivos de preguntas. Luego recarga la página." })));
    return;
  }
  var cargado = normalizeProgress(lsGet(LS_PROGRESS));
  S.prog = cargado.prog;
  S.prog.review = S.prog.review.filter(function (id) { return S.QI[id]; });
  S.prog.marks = S.prog.marks.filter(function (id) { return S.QI[id]; });
  if (migrarNivelesTarjetas()) saveProg();
  var hv = location.hash.slice(1);
  if (VIEWS.some(function (x) { return x[0] === hv; })) S.view = hv;
  S.session = loadSavedSession();
  render();
  if (cargado.reparado) toast("Había datos de progreso dañados: se han descartado los campos que no se podían leer.");
  if (S.session) startTimer();
}

/* ============ 4. Progreso y estadísticas ============ */
function recordAnswer(qid, ok) {
  var s = S.prog.q[qid] || [0, 0, 0];
  s[0]++;
  if (ok) s[1]++;
  s[2] = ok ? 1 : 0;
  S.prog.q[qid] = s;
  var i = S.prog.review.indexOf(qid);
  if (ok && i >= 0) S.prog.review.splice(i, 1);
  if (!ok && i < 0) S.prog.review.push(qid);
}

function toggleMark(id) {
  var i = S.prog.marks.indexOf(id);
  if (i >= 0) S.prog.marks.splice(i, 1);
  else S.prog.marks.push(id);
  saveProg();
}

function markText(id) {
  return S.prog.marks.indexOf(id) >= 0 ? "Quitar marca" : "Marcar";
}

function grade(p) {
  var e = exam();
  return p >= e.target ? "good" : (p >= e.pass ? "warn" : "bad");
}

function domainStats() {
  var out = {};
  domains().forEach(function (d) { out[d.k] = { seen: 0, c: 0, qs: 0, done: 0 }; });
  S.Q.forEach(function (q) {
    var o = out[q.d];
    if (!o) return;
    o.qs++;
    var s = S.prog.q[q.id];
    if (s) { o.done++; o.seen += s[0]; o.c += s[1]; }
  });
  return out;
}

function fullAttempts() {
  var n = scoredCount();
  return S.prog.attempts.filter(function (a) {
    return a.mode === "mock" && a.t === n || a.mode === "custom" && a.t >= n;
  });
}

function readiness() {
  var m = fullAttempts();
  var T = exam().target;
  var P = exam().pass;
  if (!m.length) return { label: "Sin simulacros", cls: "", detail: "Haz un simulacro como diagnóstico." };
  var last2 = m.slice(-2);
  if (last2.length === 2 && last2.every(function (a) { return a.pct >= T; })) {
    return { label: "Listo", cls: "good", detail: "Dos simulacros seguidos ≥ " + T + "%." };
  }
  var last = m[m.length - 1].pct;
  if (last >= P) return { label: "Cerca", cls: "warn", detail: "Último " + last + "%. Objetivo: dos seguidos ≥ " + T + "%." };
  return { label: "Aún no", cls: "bad", detail: "Último " + last + "%. Repasa los bloques en rojo." };
}

function qStatus(id) {
  var s = S.prog.q[id];
  if (!s) return "new";
  return s[2] ? "ok" : "bad";
}

/* ============ 5. Sesiones y cronómetro ============ */
function pickWeighted(pool, n) {
  var ds = domains();
  var sumW = ds.reduce(function (s, d) { return s + (d.w || 1); }, 0) || 1;
  var by = {};
  pool.forEach(function (q) { (by[q.d] = by[q.d] || []).push(q); });
  var picked = [];
  var quota = {};
  var tot = 0;
  ds.forEach(function (d) {
    quota[d.k] = Math.round(n * (d.w || 1) / sumW);
    tot += quota[d.k];
  });
  var diff = n - tot;
  var order = ds.slice().sort(function (a, b) { return (b.w || 1) - (a.w || 1); });
  var k = 0;
  while (diff !== 0 && order.length && k < 100) {
    var dk = order[k % order.length].k;
    if (diff > 0) { quota[dk]++; diff--; }
    else if (quota[dk] > 0) { quota[dk]--; diff++; }
    k++;
  }
  ds.forEach(function (d) {
    var arr = shuffle(by[d.k] || []);
    picked = picked.concat(arr.slice(0, quota[d.k]));
  });
  if (picked.length < n) {
    var have = {};
    picked.forEach(function (q) { have[q.id] = 1; });
    picked = picked.concat(shuffle(pool.filter(function (q) { return !have[q.id]; })).slice(0, n - picked.length));
  }
  return shuffle(picked).slice(0, n);
}

function beginSession(o) {
  if (!o.qids.length) { toast("No hay preguntas disponibles."); return; }
  var order = {};
  o.qids.forEach(function (id) {
    order[id] = shuffle(S.QI[id].o.map(function (_, i) { return i; }));
  });
  S.result = null;
  S.session = {
    scored: o.scored || o.qids.length,
    mode: o.mode,
    set: o.set || null,
    title: o.title,
    qids: o.qids,
    order: order,
    ans: {},
    flags: {},
    checked: {},
    cur: 0,
    startedAt: Date.now(),
    duration: o.duration || 0,
    feedback: !!o.feedback
  };
  lsSet(LS_SESSION, S.session);
  pendingFocus = "qtext";
  render();
  window.scrollTo(0, 0);
  if (S.session) startTimer();
}

function startMock(n) {
  var ids = setIds(n);
  var scored = Math.min(scoredCount(), ids.length);
  beginSession({
    mode: "mock", set: n, title: setLabel(n),
    qids: shuffle(ids.slice(0, scored)).concat(ids.slice(scored)),
    scored: scored, duration: exam().minutes * 60, feedback: false
  });
}

function startCustomExam() {
  var c = S.ui.custom;
  var e = exam();
  var n = Math.max(1, Math.min(200, parseInt(c.n || e.questions, 10) || e.questions));
  var setsSel = c.sets || S.sets.map(function (x) { return x.n; });
  var pool = poolFromSets(setsSel).filter(function (q) { return !c.unseen || !S.prog.q[q.id]; });
  if (!pool.length) { toast("No hay preguntas con esos filtros."); return; }
  var picked = pickWeighted(pool, Math.min(n, pool.length));
  beginSession({
    mode: "custom", title: "Examen a medida · " + picked.length + " preguntas",
    qids: picked.map(function (q) { return q.id; }),
    duration: Math.round(e.minutes * 60 * picked.length / Math.max(1, e.questions)),
    feedback: false
  });
}

function startPractice(opts) {
  var p = Object.assign({}, S.ui.practice, opts || {});
  var setsSel = p.sets || practiceSetsDefault();
  var pool = poolFromSets(setsSel).filter(function (q) { return p.d === "ALL" || q.d === p.d; });
  var topic = topics().find(function (t) { return t.k === p.topic && (p.d === "ALL" || t.d === p.d); });
  if (topic) pool = pool.filter(function (q) { return topicMatches(q, topic); });
  if (p.only === "marks") pool = S.Q.filter(function (q) { return S.prog.marks.indexOf(q.id) >= 0; });
  if (p.only === "new") pool = pool.filter(function (q) { return !S.prog.q[q.id]; });
  if (!pool.length) { toast("No hay preguntas con esos filtros."); return; }
  var n = p.count === "ALL" ? pool.length : Math.min(pool.length, parseInt(p.count, 10) || 20);
  var sc = function (q) {
    var s = S.prog.q[q.id];
    if (!s) return 0;
    return s[2] === 0 ? -1 : 1;
  };
  if (p.order === "smart") pool = shuffle(pool).sort(function (a, b) { return sc(a) - sc(b); });
  else pool = shuffle(pool);
  var picked = pool.slice(0, n);
  var title = p.only === "marks" ? "Preguntas marcadas" : ("Práctica · " + (p.d === "ALL" ? "todos los bloques" : DN(p.d)) + (topic ? " · " + topicLabel(topic) : ""));
  beginSession({ mode: "practice", title: title, qids: picked.map(function (q) { return q.id; }), feedback: true });
}

function startReview() {
  var ids = S.prog.review.filter(function (id) { return S.QI[id]; });
  if (!ids.length) return;
  beginSession({ mode: "review", title: "Repaso de fallos", qids: shuffle(ids), feedback: true });
}

function startSingle(id) {
  beginSession({ mode: "practice", title: "Pregunta " + id, qids: [id], feedback: true });
}

function persistSession() {
  lsSet(LS_SESSION, S.session);
}

function remaining() {
  return S.session.duration - (Date.now() - S.session.startedAt) / 1000;
}

function isCorrect(s, id) {
  return sameSet(s.ans[id] || [], S.QI[id].a);
}

function finishSession() {
  stopTimer();
  var s = S.session;
  var res;
  if (!s) return;
  closeDialog();
  if (s.mode === "mock" || s.mode === "custom") {
    var by = {};
    domains().forEach(function (d) { by[d.k] = [0, 0]; });
    var c = 0;
    s.qids.forEach(function (id, i) {
      var ok = isCorrect(s, id);
      if (i < s.scored) {
        var d = S.QI[id].d;
        if (!by[d]) by[d] = [0, 0];
        by[d][1]++;
        if (ok) { by[d][0]++; c++; }
      }
      // Solo las preguntas contestadas y evaluables pasan al repaso de fallos.
      if (i < s.scored && (s.ans[id] || []).length) recordAnswer(id, ok);
    });
    var secs = Math.min(s.duration, Math.round((Date.now() - s.startedAt) / 1000));
    var att = {
      mode: s.mode, set: s.set, date: new Date().toISOString(),
      c: c, t: s.scored, pct: pct(c, s.scored), secs: secs, dur: s.duration, by: by
    };
    S.prog.attempts.push(att);
    S.prog.attempts = S.prog.attempts.slice(-80);
    saveProg();
    res = { name: "results", att: att, sess: s };
    S.ui.reviewFilter = "wrong";
  } else {
    var cc = 0;
    var t = 0;
    s.qids.forEach(function (id) {
      if (s.checked[id]) {
        t++;
        if (isCorrect(s, id)) cc++;
      }
    });
    if (t) {
      S.prog.attempts.push({ mode: s.mode, date: new Date().toISOString(), c: cc, t: t, pct: pct(cc, t) });
      S.prog.attempts = S.prog.attempts.slice(-80);
      saveProg();
    }
    res = { name: "practiceDone", c: cc, t: t, title: s.title };
  }
  S.session = null;
  lsSet(LS_SESSION, null);
  S.result = res;
  pendingFocus = null;
  render();
  window.scrollTo(0, 0);
}

var timerHandle = null;
var timerAvisado = false;

function startTimer() {
  stopTimer();
  if (!S.session || !S.session.duration) return;
  if (remaining() <= 0) { finishSession(); return; }
  timerAvisado = false;
  timerHandle = setInterval(function () {
    if (!S.session) { stopTimer(); return; }
    var r = remaining();
    var t = $("timer");
    if (t) {
      t.textContent = fmtTime(r);
      t.classList.toggle("low", r < 600);
    }
    if (r < 600 && !timerAvisado) {
      timerAvisado = true;
      anunciar("Quedan 10 minutos.");
    }
    if (r <= 0) finishSession();
  }, 1000);
}

function stopTimer() {
  if (timerHandle) {
    clearInterval(timerHandle);
    timerHandle = null;
  }
}

function anunciar(texto) {
  var region = $("anuncios");
  if (region) region.textContent = texto;
}

/* ============ 6. Diálogos y avisos ============ */
var dialogOpener = null;
var pendingFocus = null;

function dialog(title, body, actions, wide) {
  closeDialog();
  dialogOpener = document.activeElement;
  var list = actions || [{ label: "Cerrar" }];
  var box = h("dialog", { class: "dialog" + (wide ? " wide" : ""), "aria-label": title },
    h("h2", { text: title }),
    body,
    h("div", { class: "row end" }, list.map(function (a) {
      return h("button", {
        class: "btn" + (a.primary ? " primary" : "") + (a.danger ? " danger" : ""),
        type: "button",
        text: a.label,
        onclick: function () {
          if (a.keep) { if (a.fn) a.fn(); return; }
          closeDialog();
          if (a.fn) a.fn();
        }
      });
    })));
  box.addEventListener("close", function () { box.remove(); });
  $("dialogRoot").appendChild(box);
  box.showModal();
  var first = box.querySelector("textarea,input,button.primary") || box.querySelector("button");
  if (first) first.focus();
  return box;
}

function closeDialog() {
  var root = $("dialogRoot");
  var open = root.querySelector("dialog");
  if (open && open.open) open.close();
  root.replaceChildren();
  if (dialogOpener && dialogOpener.isConnected && typeof dialogOpener.focus === "function") {
    dialogOpener.focus();
  }
  dialogOpener = null;
}

function confirmDlg(title, text, label, fn, danger) {
  dialog(title, h("p", { class: "m0", text: text }), [
    { label: label, primary: !danger, danger: danger, fn: fn },
    { label: "Cancelar" }
  ]);
}

function toast(t) {
  return dialog("Aviso", h("p", { class: "m0", text: t }), [{ label: "Vale", primary: true }]);
}

function copyText(txt, title) {
  var ta = h("textarea", { class: "copybox", readonly: true, "aria-label": "Texto para copiar" });
  ta.value = txt;
  var show = function (ok) {
    dialog(title || (ok ? "Copiado" : "Copia el texto"),
      h("div", { class: "stack" },
        h("p", { class: "small muted m0", text: ok ? "Ya está en el portapapeles." : "Selecciónalo y cópialo." }),
        ta),
      [{ label: "Cerrar", primary: true }], true);
    if (!ok) { ta.focus(); ta.select(); }
  };
  try {
    navigator.clipboard.writeText(txt).then(function () { show(true); }, function () { show(false); });
  } catch (e) {
    show(false);
  }
}

/* ============ 7. Cabecera y rutas ============ */
function renderHeader() {
  var top = $("top");
  top.replaceChildren(h("div", { class: "brand" },
    h("h1", { text: TITLE }),
    h("span", { class: "small muted", text: "Progreso guardado en este navegador" })));
  if (S.pack && !S.session) {
    top.appendChild(h("nav", { class: "tabs", "aria-label": "Secciones" }, VIEWS.map(function (v) {
      return h("a", {
        href: "#" + v[0],
        "aria-current": S.view === v[0] ? "page" : null,
        "data-key": "nav-" + v[0],
        text: v[1],
        onclick: function () {
          if (S.result && S.view === v[0]) { S.result = null; render(); }
        }
      });
    })));
  }
}

function go(v) {
  if (location.hash !== "#" + v) location.hash = v;
  else { S.view = v; render(); }
}

window.addEventListener("hashchange", function () {
  var v = location.hash.slice(1);
  if (VIEWS.some(function (x) { return x[0] === v; })) {
    S.view = v;
    S.result = null;
    pendingFocus = null;
    render();
    window.scrollTo(0, 0);
  }
});

function render() {
  if (!S.pack) return;
  renderHeader();
  var active = document.activeElement;
  var key = pendingFocus || (active && active.getAttribute ? active.getAttribute("data-key") : null);
  var selStart = active && typeof active.selectionStart === "number" ? active.selectionStart : null;
  var selEnd = active && typeof active.selectionEnd === "number" ? active.selectionEnd : null;
  pendingFocus = null;
  var v = $("view");
  v.replaceChildren();
  if (S.session) v.appendChild(renderSession());
  else if (S.result) v.appendChild(S.result.name === "results" ? renderResults() : renderPracticeDone());
  else {
    var map = { inicio: renderHome, plan: renderPlan, guia: renderGuide, practicar: renderPractice,
      simulacros: renderMocks, banco: renderBank, tarjetas: renderCards, ajustes: renderSettings };
    v.appendChild((map[S.view] || renderHome)());
  }
  if (key) {
    var target = v.querySelector('[data-key="' + key + '"]') || document.querySelector('#top [data-key="' + key + '"]');
    if (target && typeof target.focus === "function") {
      target.focus();
      if (selStart !== null && typeof target.setSelectionRange === "function") {
        try { target.setSelectionRange(selStart, selEnd); } catch (e) { /* no es un campo de texto */ }
      }
    }
  }
}

/* ============ 8. Piezas de vista compartidas ============ */
function statBox(k, v, s, extra) {
  return h("div", { class: "stat" }, h("span", { class: "k", text: k }), v, s ? h("span", { class: "s", text: s }) : null, extra || null);
}

function domainOptions(allLabel) {
  return [[allLabel, "ALL"]].concat(domains().map(function (d) { return [d.n, d.k]; }));
}

function sel(opts, val, fn, label) {
  return h("select", {
    "aria-label": label || null,
    "data-key": label ? "sel-" + label : null,
    onchange: function (ev) { fn(ev.target.value); }
  }, opts.map(function (o) {
    return h("option", { value: o[1] !== undefined ? o[1] : o[0], text: o[0], selected: (o[1] !== undefined ? o[1] : o[0]) === val });
  }));
}

function setChecks(selected, onChange) {
  return h("div", { class: "row" }, S.sets.map(function (s) {
    return h("label", { class: "inl" },
      h("input", {
        type: "checkbox",
        checked: selected.indexOf(s.n) >= 0,
        onchange: function (ev) {
          var arr = selected.slice();
          if (ev.target.checked) { if (arr.indexOf(s.n) < 0) arr.push(s.n); }
          else arr = arr.filter(function (x) { return x !== s.n; });
          onChange(arr);
        }
      }),
      s.label + (s.reserved ? " (reservado)" : ""));
  }));
}

function warnBox(q) {
  if (!q.warn) return null;
  return h("div", { class: "expl warn" }, h("strong", { text: "Ojo con la fuente: " }), q.warn);
}

/* Lista de opciones única para banco, corrección y revisión. */
function optionList(q, order, mine, show) {
  mine = mine || [];
  var showState = show === undefined ? true : show;
  return h("ol", { class: "opts" }, (order || q.o.map(function (_, i) { return i; })).map(function (orig, pos) {
    var correct = q.a.indexOf(orig) >= 0;
    var cls = "opt";
    if (mine.indexOf(orig) >= 0) cls += " sel";
    if (showState && correct) cls += " right";
    if (showState && !correct && mine.indexOf(orig) >= 0) cls += " wrong";
    var state = null;
    if (showState && correct) state = h("span", { class: "opt-state", text: "(correcta)" });
    else if (showState && mine.indexOf(orig) >= 0) state = h("span", { class: "opt-state", text: "(tu respuesta)" });
    return h("li", {}, h("div", { class: cls },
      h("span", { class: "let", text: letters(pos) }),
      h("span", { text: q.o[orig] }),
      state));
  }));
}

function domainLedger(onPractice) {
  var ds = domainStats();
  var T = exam().target;
  var tb = h("tbody");
  domains().forEach(function (d) {
    var s = ds[d.k] || { seen: 0, c: 0, qs: 0, done: 0 };
    var p = s.seen ? pct(s.c, s.seen) : null;
    var cls = p === null ? "" : grade(p);
    tb.appendChild(h("tr", {},
      h("td", { class: "m0", text: d.n }),
      h("td", { class: "num", text: (d.w || "—") + "%" }),
      h("td", {}, h("div", { class: "row nowrap" },
        h("div", { class: "bar " + cls, style: "flex:1" },
          h("span", { style: "width:" + (p || 0) + "%" }),
          h("i", { class: "tick", style: "left:" + T + "%" })),
        h("span", { class: "num small w38", text: p === null ? "—" : p + "%" }))),
      h("td", { class: "num small muted", text: s.done + "/" + s.qs }),
      h("td", {}, h("button", { class: "btn small", text: "Practicar", onclick: function () { onPractice(d.k); } }))));
  });
  return h("div", { class: "table-scroll" }, h("table", { class: "ledger" },
    h("thead", {}, h("tr", {}, ["Parte", "Peso", "Acierto", "Vistas", ""].map(function (t) { return h("th", { text: t }); }))),
    tb));
}

function taskList(tasks) {
  return h("div", { class: "stack tight" }, tasks.map(function (t) {
    var on = !!S.prog.plan[t.id];
    return h("label", { class: "task" + (on ? " done" : "") },
      h("input", {
        type: "checkbox",
        checked: on,
        onchange: function (ev) {
          if (ev.target.checked) S.prog.plan[t.id] = 1;
          else delete S.prog.plan[t.id];
          saveProg();
          ev.target.parentNode.classList.toggle("done", ev.target.checked);
        }
      }),
      h("span", {}, inline(t.text)));
  }));
}

/* ============ 9. Vistas ============ */
function currentWeek(plan) {
  if (!plan) return null;
  var t = today();
  return (plan.weeks || []).filter(function (w) { return w.start <= t && t <= w.end; })[0] ||
    (plan.weeks || []).filter(function (w) { return w.start > t; })[0] || null;
}

function activePlan() {
  return planConFechas(S.pack.plan || null);
}

/* Las fechas del plan salen de la fecha de examen editable: la última semana
 * termina ese día y las veinte se reparten hacia atrás. Sin fecha no se
 * inventa un calendario y las semanas se muestran sin días. */
function isoDay(d) {
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}

function planConFechas(plan) {
  if (!plan || !Array.isArray(plan.weeks) || !plan.weeks.length) return plan;
  if (!S.prog.examDate) return plan;
  var fin = new Date(S.prog.examDate + "T12:00:00");
  if (isNaN(fin.getTime())) return plan;
  var total = plan.weeks.length;
  var salida = Object.assign({}, plan);
  salida.weeks = plan.weeks.map(function (w, i) {
    var ultimo = new Date(fin.getTime());
    ultimo.setDate(ultimo.getDate() - (total - 1 - i) * 7);
    var primero = new Date(ultimo.getTime());
    primero.setDate(primero.getDate() - 6);
    return Object.assign({}, w, { start: isoDay(primero), end: isoDay(ultimo) });
  });
  salida.checkpoints = (plan.checkpoints || []).map(function (c) {
    var w = salida.weeks[Math.min(Math.max(c.week || total, 1), total) - 1];
    return Object.assign({}, c, { date: w ? w.end : "" });
  });
  return salida;
}

function renderHome() {
  var root = h("div", { class: "stack spaced-l" });
  var e = exam();
  var saved = loadSavedSession();
  if (saved) {
    var left = saved.duration ? saved.duration - (Date.now() - saved.startedAt) / 1000 : null;
    var ans = Object.keys(saved.ans || {}).length;
    root.appendChild(h("div", { class: "panel row between" },
      h("div", {},
        h("h3", { text: "Sesión a medias: " + saved.title }),
        h("div", { class: "small muted", text: ans + " de " + saved.qids.length + " respondidas" +
          (left !== null ? " · el reloj sigue corriendo: quedan " + fmtTime(Math.max(0, left)) : "") })),
      h("div", { class: "row" },
        h("button", { class: "btn primary", text: "Continuar", onclick: function () { S.session = saved; render(); startTimer(); } }),
        h("button", { class: "btn", text: "Descartar", onclick: function () { lsSet(LS_SESSION, null); render(); } }))));
  }
  var m = fullAttempts();
  var best = m.reduce(function (x, a) { return Math.max(x, a.pct); }, 0);
  var l3 = m.slice(-3);
  var avg = l3.length ? Math.round(l3.reduce(function (s, a) { return s + a.pct; }, 0) / l3.length) : null;
  var days = null;
  if (S.prog.examDate) days = Math.ceil((new Date(S.prog.examDate + "T12:00:00") - new Date()) / 86400000);
  var rd = readiness();
  var dateIn = h("input", {
    type: "date",
    value: S.prog.examDate || "",
    "aria-label": "Fecha del examen",
    "data-key": "exam-date",
    onchange: function (ev) { S.prog.examDate = ev.target.value; saveProg(); render(); }
  });
  root.appendChild(h("div", { class: "strip" },
    statBox("Fecha del examen",
      h("span", { class: "v", text: days === null || isNaN(days) ? "Sin fijar" : (days < 0 ? "Fecha pasada" : days === 0 ? "Hoy" : days + " días") }),
      null, dateIn),
    statBox("Preparación", h("span", { class: "v" }, h("span", { class: "chip big " + rd.cls, text: rd.label })), rd.detail),
    statBox("Mejor simulacro", h("span", { class: "v", text: m.length ? best + "%" : "—" }), "Aprobado " + e.pass + "% · objetivo " + e.target + "%"),
    statBox("Media últimos 3", h("span", { class: "v", text: avg === null ? "—" : avg + "%" }), "Simulacros completos"),
    statBox("Preguntas vistas",
      h("span", { class: "v", text: Object.keys(S.prog.q).filter(function (k) { return S.QI[k]; }).length + " / " + S.Q.length }),
      S.prog.review.length + " fallos pendientes")));
  var plan = activePlan();
  var w = currentWeek(plan);
  if (w) {
    var done = w.tasks.filter(function (t) { return S.prog.plan[t.id]; }).length;
    root.appendChild(h("section", { class: "panel stack" },
      h("div", { class: "sec-head m0" },
        h("h2", { text: "Esta semana · " + w.title }),
        h("a", { href: "#plan", class: "small", text: "Ver el plan completo" })),
      h("div", { class: "small muted", text: fmtDay(w.start) + " – " + fmtDay(w.end) + " · " + done + " de " + w.tasks.length + " hechas" }),
      taskList(w.tasks)));
  }
  root.appendChild(h("section", {},
    h("div", { class: "sec-head" },
      h("h2", { text: "Acierto por parte" }),
      h("span", { class: "small muted ledger-key", text: "La línea marca el " + e.target + "%." })),
    h("div", { class: "panel" }, domainLedger(function (k) { S.ui.practice.d = k; S.ui.practice.topic = "ALL"; startPractice({ d: k, topic: "ALL" }); }))));
  var two = h("div", { class: "grid2" });
  two.appendChild(h("section", { class: "panel stack" },
    h("h2", { text: "Repasar" }),
    h("div", { class: "row" },
      h("button", {
        class: "btn primary", text: "Fallos pendientes (" + S.prog.review.length + ")",
        disabled: !S.prog.review.length, onclick: startReview
      }),
      h("button", {
        class: "btn", text: "Marcadas (" + S.prog.marks.length + ")",
        disabled: !S.prog.marks.length,
        onclick: function () { startPractice({ only: "marks", count: "ALL" }); }
      }),
      h("button", { class: "btn", text: "20 nuevas", onclick: function () { startPractice({ only: "new", count: "20", d: "ALL" }); } })),
    h("p", { class: "small muted m0", text: "Cada fallo sale de la lista cuando lo aciertas." })));
  var hist = h("section", { class: "panel stack" }, h("h2", { text: "Historial" }));
  var rec = S.prog.attempts.slice(-8).reverse();
  if (!rec.length) hist.appendChild(h("p", { class: "muted m0", text: "Aún no hay intentos." }));
  else {
    hist.appendChild(h("div", { class: "table-scroll" }, h("table", { class: "ledger" }, h("tbody", {}, rec.map(function (a) {
      var lab = a.mode === "mock" ? setLabel(a.set) : (a.mode === "custom" ? "Examen a medida" : (a.mode === "review" ? "Repaso de fallos" : "Práctica"));
      return h("tr", {},
        h("td", { text: lab }),
        h("td", { class: "num small muted", text: fmtDate(a.date) }),
        h("td", { class: "num", text: a.c + "/" + a.t }),
        h("td", {}, h("span", { class: "chip " + grade(a.pct), text: a.pct + "%" })));
    })))));
  }
  two.appendChild(hist);
  root.appendChild(two);
  return root;
}

function renderPlan() {
  var root = h("div", { class: "stack spaced" });
  var plan = activePlan();
  var t = today();
  root.appendChild(h("h2", { text: "Plan de estudio" }));
  if (!plan) root.appendChild(h("div", { class: "panel empty", text: "Aún no hay un plan. Puedes apuntar tus tareas abajo." }));
  else {
    var total = 0;
    var done = 0;
    (plan.weeks || []).forEach(function (w) {
      w.tasks.forEach(function (x) { total++; if (S.prog.plan[x.id]) done++; });
    });
    root.appendChild(h("div", { class: "row" },
      h("div", { class: "bar good", style: "flex:1;max-width:420px" }, h("span", { style: "width:" + pct(done, total) + "%" })),
      h("span", { class: "small muted", text: done + " de " + total + " tareas hechas" })));
    if (!S.prog.examDate) {
      root.appendChild(h("p", { class: "small muted m0",
        text: "Fija la fecha del examen en Inicio para repartir las veinte semanas en el calendario. Sin fecha, el plan no muestra días." }));
    }
    if (plan.checkpoints && plan.checkpoints.length) {
      var cp = h("div", { class: "table-scroll" }, h("table", { class: "ledger" },
        h("thead", {}, h("tr", {}, ["Fecha", "Punto de control", "Resultado"].map(function (x) { return h("th", { text: x }); }))),
        h("tbody", {}, plan.checkpoints.map(function (c) {
          var r = c.set ? S.prog.attempts.filter(function (a) { return a.mode === "mock" && a.set === c.set; })[0] : null;
          return h("tr", {},
            h("td", { class: "num", text: c.date ? fmtDay(c.date) : "—" }),
            h("td", { text: c.label }),
            h("td", {}, r ? h("span", { class: "chip " + grade(r.pct), text: "1.er intento " + r.pct + "%" })
              : (setIds(c.set).length ? h("button", { class: "btn small", text: "Hacerlo", onclick: function () { confirmMock(c.set); } })
                : h("span", { class: "small muted", text: c.date < t ? "—" : "Pendiente" }))));
        }))));
      root.appendChild(h("section", { class: "panel" }, h("h3", { style: "margin-bottom:8px", text: "Puntos de control" }), cp));
    }
    (plan.weeks || []).forEach(function (w) {
      var now = w.start <= t && t <= w.end;
      var past = w.end < t;
      var d = w.tasks.filter(function (x) { return S.prog.plan[x.id]; }).length;
      root.appendChild(h("section", { class: "panel week" + (now ? " now" : "") + (past && d < w.tasks.length ? "" : past ? " past" : "") },
        h("div", { class: "row between" },
          h("h3", { text: w.title }),
          h("span", { class: "small muted", text: (w.start ? fmtDay(w.start) + " – " + fmtDay(w.end) + " · " : "") + d + "/" + w.tasks.length + (now ? " · esta semana" : "") })),
        taskList(w.tasks)));
    });
    if (plan.md) root.appendChild(h("section", { class: "panel" }, h("h3", { style: "margin-bottom:8px", text: "Cómo seguir el plan" }), md(plan.md)));
  }
  var ut = S.prog.userTasks;
  var inp = h("input", { type: "text", placeholder: "Nueva tarea", "aria-label": "Nueva tarea", class: "flex1", "data-key": "new-task" });
  root.appendChild(h("section", { class: "panel stack" },
    h("h3", { text: "Mis tareas" }),
    ut.length ? h("div", { class: "stack tight" }, ut.map(function (x) {
      return h("div", { class: "row between" },
        h("label", { class: "task" + (x.done ? " done" : "") },
          h("input", {
            type: "checkbox", checked: x.done,
            onchange: function (ev) {
              x.done = ev.target.checked;
              saveProg();
              ev.target.parentNode.classList.toggle("done", x.done);
            }
          }),
          h("span", { text: x.text })),
        h("button", {
          class: "btn small ghost", text: "Quitar",
          onclick: function () { S.prog.userTasks = ut.filter(function (y) { return y !== x; }); saveProg(); render(); }
        }));
    })) : h("p", { class: "small muted m0", text: "Apunta aquí lo que no esté en el plan." }),
    h("form", {
      class: "row",
      onsubmit: function (ev) {
        ev.preventDefault();
        if (!inp.value.trim()) return;
        S.prog.userTasks.push({ id: uid("t"), text: inp.value.trim(), done: false });
        saveProg();
        render();
      }
    }, inp, h("button", { class: "btn", type: "submit", text: "Añadir" }))));
  return root;
}

function allGuide() {
  return ((S.pack && S.pack.guide) || []).concat(S.prog.userGuide || []);
}

function allCues() {
  return S.pack.cues || [];
}

function renderGuide() {
  var secs = allGuide();
  var q = S.ui.guideQ.trim().toLowerCase();
  var root = h("div", { class: "stack" });
  var search = h("input", {
    type: "search",
    placeholder: "Buscar en la guía…",
    "aria-label": "Buscar en la guía",
    value: S.ui.guideQ,
    class: "grow",
    "data-key": "search-guide",
    oninput: function (ev) { S.ui.guideQ = ev.target.value; render(); }
  });
  root.appendChild(h("div", { class: "row" }, search,
    h("button", { class: "btn", text: "Añadir sección", onclick: function () { guideForm(null); } })));
  if (!secs.length) {
    root.appendChild(h("div", { class: "panel empty", text: "Todavía no hay apuntes en la guía." }));
    return root;
  }
  var match = function (s) {
    if (!q) return true;
    var txt = (s.title + " " + (s.md || "")).toLowerCase();
    if (s.kind === "cues") txt += " " + allCues().map(function (c) { return c.cue + " " + c.ans + " " + c.trap; }).join(" ").toLowerCase();
    return txt.indexOf(q) >= 0;
  };
  var vis = secs.filter(match);
  if (!S.ui.guideSec || !vis.some(function (s) { return s.id === S.ui.guideSec; })) S.ui.guideSec = vis.length ? vis[0].id : null;
  var toc = h("nav", { class: "toc", "aria-label": "Índice" }, vis.map(function (s) {
    return h("a", {
      href: "#guia", class: s.id === S.ui.guideSec ? "on" : "", text: s.title,
      onclick: function (ev) { ev.preventDefault(); S.ui.guideSec = s.id; render(); window.scrollTo(0, 0); }
    });
  }));
  var tsel = h("select", {
    class: "toc-select", "aria-label": "Sección",
    onchange: function (ev) { S.ui.guideSec = ev.target.value; render(); }
  }, vis.map(function (s) { return h("option", { value: s.id, text: s.title, selected: s.id === S.ui.guideSec }); }));
  var cur = vis.filter(function (s) { return s.id === S.ui.guideSec; })[0];
  var content = h("article", { class: "panel stack" });
  if (!cur) content.appendChild(h("p", { class: "muted", text: "Nada coincide con la búsqueda." }));
  else {
    content.appendChild(h("div", { class: "row between" },
      h("h2", { text: cur.title }),
      h("div", { class: "row" },
        (S.prog.userGuide || []).indexOf(cur) >= 0 ? h("button", { class: "btn small", text: "Editar", onclick: function () { guideForm(cur); } }) : null,
        (S.prog.userGuide || []).indexOf(cur) >= 0 ? h("button", {
          class: "btn small danger", text: "Borrar",
          onclick: function () {
            confirmDlg("Borrar sección", 'Se borrará "' + cur.title + '".', "Borrar", function () {
              S.prog.userGuide = S.prog.userGuide.filter(function (x) { return x !== cur; });
              saveProg();
              render();
            }, true);
          }
        }) : null,
        cur.d ? h("button", { class: "btn small", text: "Practicar esta parte", onclick: function () { startPractice({ d: cur.d }); } }) : null)));
    if (cur.md) content.appendChild(md(cur.md));
    if (cur.kind === "cues") content.appendChild(cueTable(q));
  }
  root.appendChild(tsel);
  root.appendChild(h("div", { class: "guide" }, toc, content));
  return root;
}

function cueTable(q) {
  var cues = allCues();
  var df = S.ui.cueD || "ALL";
  var chips = h("div", { class: "row" }, [["Todos", "ALL"]].concat(domains().map(function (d) { return [d.n, d.k]; })).map(function (x) {
    return h("button", {
      class: "btn small" + (df === x[1] ? " primary" : ""), text: x[0],
      onclick: function () { S.ui.cueD = x[1]; render(); }
    });
  }));
  var rows = cues.filter(function (c) {
    return (df === "ALL" || c.d === df) && (!q || (c.cue + " " + c.ans + " " + c.trap).toLowerCase().indexOf(q) >= 0);
  });
  return h("div", { class: "stack" }, chips,
    h("div", { class: "table-scroll md" }, h("table", {},
      h("thead", {}, h("tr", {}, ["Si el enunciado dice…", "La respuesta suele ser", "Trampa típica"].map(function (t) { return h("th", { text: t }); }))),
      h("tbody", {}, rows.map(function (c) {
        return h("tr", {}, h("td", { text: c.cue }), h("td", { class: "m0", text: c.ans }), h("td", { class: "muted", text: c.trap || "" }));
      })))));
}

function guideForm(sec) {
  var title = h("input", { type: "text", value: sec ? sec.title : "", placeholder: "Título", "aria-label": "Título" });
  var dsel = h("select", { "aria-label": "Parte" }, [h("option", { value: "", text: "Sin parte" })].concat(domains().map(function (d) {
    return h("option", { value: d.k, text: d.n, selected: sec && sec.d === d.k });
  })));
  var body = h("textarea", {
    value: sec ? sec.md : "", "aria-label": "Contenido de la sección",
    style: "min-height:260px;font-family:var(--mono);font-size:13px",
    placeholder: "Markdown: **negrita**, listas con -, tablas con |"
  });
  dialog(sec ? "Editar sección" : "Nueva sección de la guía",
    h("div", { class: "stack" },
      h("div", { class: "row" },
        h("label", { class: "f flex1" }, "Título", title),
        h("label", { class: "f" }, "Parte", dsel)),
      body),
    [{
      label: "Guardar", primary: true, fn: function () {
        if (!title.value.trim()) return;
        if (sec) {
          sec.title = title.value.trim();
          sec.d = dsel.value || null;
          sec.md = body.value;
        } else {
          S.prog.userGuide.push({ id: uid("g"), title: title.value.trim(), d: dsel.value || null, md: body.value });
        }
        saveProg();
        render();
      }
    }, { label: "Cancelar" }], true);
}

function renderPractice() {
  var p = S.ui.practice;
  if (!p.sets) p.sets = practiceSetsDefault();
  var root = h("div", { class: "stack spaced" });
  var hasSets = S.sets.length > 0;
  root.appendChild(h("section", { class: "panel stack" },
    h("h2", { text: "Práctica con corrección inmediata" }),
    h("div", { class: "row" },
      h("label", { class: "f" }, "Parte", sel(domainOptions("Todos (mezcla)"), p.d, function (v) { p.d = v; p.topic = "ALL"; render(); }, "Parte")),
      h("label", { class: "f" }, "Tema", sel([["Todos los temas", "ALL"]].concat(topics().filter(function (t) { return p.d === "ALL" || t.d === p.d; }).map(function (t) { return [topicLabel(t) + " (" + S.Q.filter(function (q) { return topicMatches(q, t); }).length + ")", t.k]; })), p.topic, function (v) { p.topic = v; }, "Tema")),
      h("label", { class: "f" }, "Cantidad", sel([["10", "10"], ["20", "20"], ["40", "40"], ["Todas", "ALL"]], p.count, function (v) { p.count = v; }, "Cantidad")),
      h("label", { class: "f" }, "Orden", sel([["Primero falladas y nuevas", "smart"], ["Aleatorio", "random"]], p.order, function (v) { p.order = v; }, "Orden"))),
    hasSets ? h("div", { class: "stack tight" },
      h("span", { class: "small muted", text: "Preguntas de:" }),
      setChecks(p.sets, function (a) { p.sets = a; }),
      h("span", { class: "small muted", text: "También se incluyen las preguntas que no están en ningún simulacro." })) : null,
    h("div", { class: "row" },
      h("button", { class: "btn primary", text: "Empezar", onclick: function () { startPractice({ only: null }); } }),
      h("button", { class: "btn", text: "Solo nuevas", onclick: function () { startPractice({ only: "new" }); } }))));
  var two = h("div", { class: "grid2" });
  two.appendChild(h("section", { class: "panel stack" },
    h("h3", { text: "Repaso de fallos" }),
    h("p", { class: "muted m0", text: S.prog.review.length ? S.prog.review.length + " preguntas falladas pendientes." : "No hay fallos pendientes." }),
    h("div", {}, h("button", { class: "btn primary", text: "Repasar fallos", disabled: !S.prog.review.length, onclick: startReview }))));
  two.appendChild(h("section", { class: "panel stack" },
    h("h3", { text: "Preguntas marcadas" }),
    h("p", { class: "muted m0", text: S.prog.marks.length ? S.prog.marks.length + " preguntas que marcaste para volver a ellas." : "Marca preguntas desde el Banco o al corregirlas." }),
    h("div", {}, h("button", {
      class: "btn", text: "Practicar marcadas", disabled: !S.prog.marks.length,
      onclick: function () { startPractice({ only: "marks", count: "ALL" }); }
    }))));
  root.appendChild(two);
  root.appendChild(h("section", {},
    h("div", { class: "sec-head" }, h("h2", { text: "Por parte" })),
    h("div", { class: "panel" }, domainLedger(function (k) { startPractice({ d: k, topic: "ALL" }); }))));
  root.appendChild(h("section", { class: "panel stack topic-list" },
    h("h2", { text: "Por temas" }),
    ["GEN", "ESP"].map(function (domain) { return h("section", { class: "stack" },
    h("h3", { text: DN(domain) }),
    topics().filter(function (t) { return t.d === domain; }).map(function (t) {
      var qs = S.Q.filter(function (q) { return topicMatches(q, t); });
      var seen = 0, correct = 0, done = 0;
      qs.forEach(function (q) { var s = S.prog.q[q.id]; if (s) { done++; seen += s[0]; correct += s[1]; } });
      return h("div", { class: "topic-row" },
        h("div", {}, h("strong", { text: topicLabel(t) }), h("div", { class: "small muted", text: DN(t.d) + " · " + done + "/" + qs.length + " vistas · " + (seen ? pct(correct, seen) + "% acierto" : "Sin respuestas") })),
        h("button", { class: "btn", text: "Practicar tema", "aria-label": "Practicar tema " + topicLabel(t), disabled: !qs.length, onclick: function () { p.d = t.d; p.topic = t.k; startPractice({ only: null }); } }));
    })); })));
  return root;
}

function confirmMock(n) {
  var cnt = setIds(n).length;
  var mins = exam().minutes;
  var reserve = Math.max(0, cnt - Math.min(scoredCount(), cnt));
  dialog(setLabel(n), h("p", { class: "m0", text: cnt + " preguntas y " + mins + " minutos. " +
    (reserve ? "Las últimas " + reserve + " preguntas son de reserva. " : "") +
    "Los errores y las respuestas en blanco no restan. El reloj sigue en marcha aunque cierres la página." }),
  [{ label: "Empezar ahora", primary: true, fn: function () { startMock(n); } }, { label: "Cancelar" }]);
}

function renderMocks() {
  var e = exam();
  var root = h("div", { class: "stack spaced" });
  var ss = S.sets;
  if (ss.length) {
    var grid = h("div", { class: "cards" });
    ss.forEach(function (s) {
      var at = S.prog.attempts.filter(function (a) { return a.mode === "mock" && a.set === s.n; });
      var first = at[0];
      var best = at.reduce(function (x, a) { return Math.max(x, a.pct); }, -1);
      var last = at[at.length - 1];
      var cnt = s.ids.length;
      var bub = h("div", { class: "bubbles", "aria-hidden": "true" });
      var k = last ? Math.round(last.pct / 10) : 0;
      for (var i = 0; i < 10; i++) bub.appendChild(h("i", { class: last ? (i < k ? "c" : "w") : null }));
      grid.appendChild(h("div", { class: "card" + (best < 0 ? "" : (best >= e.pass ? " passed" : " failed")) },
        h("div", { class: "row between" },
          h("h3", { text: s.label }),
          s.note ? h("span", { class: "chip" + (s.reserved ? " info" : ""), text: s.note }) : null),
        h("div", { class: "row between" },
          h("span", { class: "big", text: first ? first.pct + "%" : "—" }),
          h("span", { class: "small muted", text: first ? "1.er intento" + (at.length > 1 ? " · mejor " + best + "%" : "") : cnt + " preguntas" })),
        bub,
        last ? h("div", { class: "small muted", text: "Último: " + last.pct + "% · " + fmtDate(last.date) })
          : h("div", { class: "small muted", text: e.minutes + " minutos" }),
        h("button", { class: "btn" + (best < 0 ? " primary" : ""), text: best < 0 ? "Empezar" : "Repetir", onclick: function () { confirmMock(s.n); } })));
    });
    root.appendChild(h("section", {},
      h("div", { class: "sec-head" },
        h("h2", { text: "Simulacros" }),
        h("span", { class: "small muted", text: e.questions + " preguntas · " + e.minutes + " min · aprobado " + e.pass + "%. Los errores y las respuestas en blanco no restan." })),
      grid));
  }
  if (!ss.length) root.appendChild(h("div", { class: "panel empty", text: "Todavía no hay simulacros preparados." }));
  var c = S.ui.custom;
  if (!c.sets) c.sets = ss.map(function (x) { return x.n; });
  var nIn = h("input", {
    type: "number", min: "1", max: "200", value: c.n || e.questions, "aria-label": "Preguntas del examen a medida",
    style: "width:90px", onchange: function (ev) { c.n = ev.target.value; }
  });
  root.appendChild(h("section", { class: "panel stack" },
    h("h2", { text: "Examen a medida" }),
    h("p", { class: "small muted m0", text: "Preguntas al azar con el peso de cada parte y tiempo proporcional (" + e.minutes + " min por cada " + e.questions + ")." }),
    h("div", { class: "row" },
      h("label", { class: "f" }, "Preguntas", nIn),
      h("label", { class: "inl", style: "align-self:flex-end" },
        h("input", { type: "checkbox", checked: c.unseen, onchange: function (ev) { c.unseen = ev.target.checked; } }),
        "Solo preguntas que no he visto")),
    ss.length ? setChecks(c.sets, function (a) { c.sets = a; }) : null,
    h("div", {}, h("button", { class: "btn primary", text: "Empezar examen a medida", onclick: startCustomExam }))));
  return root;
}

function bankFiltered() {
  var b = S.ui.bank;
  var q = b.q.trim().toLowerCase();
  return S.Q.filter(function (x) {
    if (b.d !== "ALL" && x.d !== b.d) return false;
    if (b.s === "0" && S.inSets.has(x.id)) return false;
    if (b.s !== "ALL" && b.s !== "0" && !setIds(Number(b.s)).includes(x.id)) return false;
    var st = qStatus(x.id);
    if (b.st === "new" && st !== "new") return false;
    if (b.st === "bad" && S.prog.review.indexOf(x.id) < 0) return false;
    if (b.st === "ok" && st !== "ok") return false;
    if (b.st === "marks" && S.prog.marks.indexOf(x.id) < 0) return false;
    if (b.st === "notes" && !S.prog.notes[x.id]) return false;
    if (q && (x.q + " " + x.o.join(" ") + " " + (x.e || "") + " " + (x.t || "") + " " + x.id).toLowerCase().indexOf(q) < 0) return false;
    return true;
  });
}

function renderBank() {
  var b = S.ui.bank;
  var root = h("div", { class: "stack" });
  var search = h("input", {
    type: "search", placeholder: "Buscar texto, tema o ID…", "aria-label": "Buscar en el banco",
    value: b.q, class: "grow", "data-key": "search-bank",
    oninput: function (ev) { b.q = ev.target.value; b.shown = 30; render(); }
  });
  root.appendChild(h("div", { class: "row" }, search,
    sel(domainOptions("Todos los bloques"), b.d, function (v) { b.d = v; b.shown = 30; render(); }, "Parte"),
    sel([["Todos los simulacros", "ALL"]].concat(S.sets.map(function (s) { return [s.label, String(s.n)]; })).concat([["Sin simulacro", "0"]]),
      b.s, function (v) { b.s = v; b.shown = 30; render(); }, "Simulacro"),
    sel([["Cualquier estado", "ALL"], ["Nuevas", "new"], ["Falladas", "bad"], ["Acertadas", "ok"], ["Marcadas", "marks"], ["Con nota", "notes"]],
      b.st, function (v) { b.st = v; b.shown = 30; render(); }, "Estado")));
  var list = bankFiltered();
  root.appendChild(h("div", { class: "small muted", text: list.length + " preguntas" }));
  var panel = h("div", { class: "panel" });
  if (!list.length) panel.appendChild(h("div", { class: "empty", text: "Ninguna pregunta coincide con los filtros." }));
  list.slice(0, b.shown).forEach(function (q) { panel.appendChild(bankItem(q)); });
  root.appendChild(panel);
  if (list.length > b.shown) {
    root.appendChild(h("div", {}, h("button", {
      class: "btn", text: "Mostrar más (" + (list.length - b.shown) + " restantes)",
      onclick: function () { b.shown += 50; pendingFocus = "more"; render(); }
    })));
  }
  return root;
}

function bankItem(q) {
  var st = qStatus(q.id);
  var s = S.prog.q[q.id];
  var marked = S.prog.marks.indexOf(q.id) >= 0;
  var det = h("details", {
    class: "item",
    open: S.ui.bank.open[q.id] ? true : null,
    "data-key": "item-" + q.id,
    ontoggle: function (ev) { S.ui.bank.open[q.id] = ev.target.open; }
  });
  det.appendChild(h("summary", {},
    h("span", { class: "chip " + (st === "ok" ? "good" : (st === "bad" ? "bad" : "")), text: st === "ok" ? "Acertada" : (st === "bad" ? "Fallada" : "Nueva") }),
    h("span", { class: "stem", text: q.q.length > 170 ? q.q.slice(0, 170) + "…" : q.q }),
    h("span", { class: "small muted mono", text: q.id })));
  var body = h("div", { class: "stack", style: "padding-left:4px" });
  body.appendChild(h("div", { class: "qmeta" },
    h("span", { class: "chip info", text: DN(q.d) }),
    q.t ? h("span", { class: "chip", text: q.t }) : null,
    s ? h("span", { class: "small muted", text: s[1] + "/" + s[0] + " aciertos" }) : null));
  if (q.q.length > 170) body.appendChild(h("p", { class: "qtext", text: q.q }));
  body.appendChild(optionList(q, null, [], true));
  if (q.e) body.appendChild(h("div", { class: "expl" }, h("p", { class: "m0", text: q.e })));
  add(body, warnBox(q));
  var src = q.src && S.pack.sources && S.pack.sources[q.src];
  if (q.src) body.appendChild(h("div", { class: "small muted" }, "Fuente: ", src ? src.name : q.src));
  var note = h("textarea", {
    value: S.prog.notes[q.id] || "", placeholder: "Tu nota sobre esta pregunta…", "aria-label": "Nota de la pregunta " + q.id,
    style: "min-height:60px",
    onchange: function (ev) {
      var v = ev.target.value.trim();
      if (v) S.prog.notes[q.id] = v;
      else delete S.prog.notes[q.id];
      saveProg();
    }
  });
  body.appendChild(note);
  body.appendChild(h("div", { class: "row" },
    h("button", { class: "btn small", text: "Practicarla", onclick: function () { startSingle(q.id); } }),
    h("button", {
      class: "btn small", text: markText(q.id),
      onclick: function () { toggleMark(q.id); pendingFocus = "mark-" + q.id; render(); }
    })));
  det.appendChild(body);
  return det;
}

/* Antes de a4401b9 el nivel se guardaba bajo «bloque|pista». Se traslada a la
 * clave actual «tema o bloque|pista|respuesta», pero solo si la pista antigua
 * identifica una única tarjeta; si está repetida, no se copia el acierto. */
function migrarNivelesTarjetas() {
  var cards = S.prog && S.prog.cards;
  if (!cards) return false;
  var usos = {};
  var claves = [];
  allCues().forEach(function (x) {
    var vieja = (x.d || "") + "|" + x.cue;
    usos[vieja] = (usos[vieja] || 0) + 1;
    claves.push({ vieja: vieja, nueva: (x.t || x.d || "") + "|" + x.cue + "|" + x.ans });
  });
  var cambios = false;
  claves.forEach(function (k) {
    if (usos[k.vieja] !== 1 || cards[k.nueva] !== undefined) return;
    if (!Object.prototype.hasOwnProperty.call(cards, k.vieja)) return;
    cards[k.nueva] = cards[k.vieja];
    cambios = true;
  });
  return cambios;
}

function renderCards() {
  var c = S.ui.cards;
  // La clave lleva tema y respuesta: hay pistas repetidas con distinta respuesta.
  var cues = allCues().map(function (x) { return Object.assign({ key: (x.t || x.d || "") + "|" + x.cue + "|" + x.ans }, x); });
  var root = h("div", { class: "stack spaced" });
  root.appendChild(h("div", { class: "row between" },
    h("h2", { text: "Tarjetas: pista → respuesta" }),
    h("div", { class: "row" },
      sel(domainOptions("Todos los bloques"), c.d, function (v) { c.d = v; c.order = null; c.idx = 0; c.flip = false; render(); }, "Parte"))));
  var pool = cues.filter(function (x) { return c.d === "ALL" || x.d === c.d; });
  if (!pool.length) {
    root.appendChild(h("div", { class: "panel empty", text: "No hay tarjetas para este bloque." }));
    return root;
  }
  var box = function (x) { return S.prog.cards[x.key] || 0; };
  if (!c.order || c.order.length !== pool.length) {
    c.order = shuffle(pool).sort(function (a, b) { return box(a) - box(b); }).map(function (x) { return x.key; });
    c.idx = 0;
  }
  var byKey = {};
  pool.forEach(function (x) { byKey[x.key] = x; });
  var cur = byKey[c.order[c.idx % c.order.length]];
  var counts = [0, 0, 0, 0, 0];
  pool.forEach(function (x) { counts[Math.min(4, box(x))]++; });
  root.appendChild(h("div", { class: "row small muted" }, "Por nivel de dominio: ",
    counts.map(function (n, i) {
      return h("span", { class: "chip" + (i === 0 ? " bad" : (i >= 3 ? " good" : "")), text: (i === 0 ? "Nuevas o falladas" : "Nivel " + i) + ": " + n });
    })));
  var card = h("button", {
    class: "panel flash", "data-key": "flash",
    onclick: function () { c.flip = !c.flip; render(); }
  },
  h("span", { class: "chip info", text: DN(cur.d) }),
  h("span", { class: "front", text: cur.cue }),
  c.flip
    ? h("span", { class: "back stack tight" }, h("span", { class: "answer", text: "→ " + cur.ans }),
      cur.trap ? h("span", { class: "muted", text: "Trampa típica: " + cur.trap }) : null)
    : h("span", { class: "small muted", text: "Toca para ver la respuesta (o pulsa espacio)" }));
  root.appendChild(card);
  var next = function (knew) {
    S.prog.cards[cur.key] = knew ? Math.min(4, box(cur) + 1) : 0;
    saveProg();
    c.idx = (c.idx + 1) % c.order.length;
    c.flip = false;
    if (c.idx === 0) c.order = null;
    pendingFocus = "flash";
    render();
  };
  root.appendChild(h("div", { class: "row" },
    h("button", { class: "btn", text: "No la sabía", disabled: !c.flip, onclick: function () { next(false); } }),
    h("button", { class: "btn primary", text: "La sabía", disabled: !c.flip, onclick: function () { next(true); } }),
    h("span", { class: "small muted", text: "Tarjeta " + ((c.idx % c.order.length) + 1) + " de " + c.order.length })));

  return root;
}

function renderSettings() {
  var e = exam();
  var root = h("div", { class: "stack" });
  root.appendChild(h("section", { class: "panel stack" },
    h("h2", { text: "Examen" }),
    h("label", { class: "f", style: "align-self:flex-start" }, "Fecha del examen",
      h("input", {
        type: "date", value: S.prog.examDate, "aria-label": "Fecha del examen",
        onchange: function (ev) { S.prog.examDate = ev.target.value; saveProg(); }
      })),
    h("p", { class: "muted m0", text: e.questions + " preguntas en " + e.minutes + " minutos. Los errores y las respuestas en blanco no restan." }),
    e.note ? h("p", { class: "notice m0", text: e.note }) : null));
  root.appendChild(h("section", { class: "panel stack" },
    h("h2", { text: "Mi progreso" }),
    h("p", { class: "muted m0", text: "El progreso solo se guarda en este navegador." }),
    h("div", { class: "row" },
      h("button", { class: "btn", text: "Copiar mi progreso", onclick: function () { copyText(JSON.stringify(S.prog), "Mi progreso"); } }),
      h("button", {
        class: "btn danger", text: "Borrar mi progreso",
        onclick: function () {
          confirmDlg("Borrar progreso", "Se borrarán tus intentos, notas, marcas, tareas y tarjetas. La fecha del examen se conserva.", "Borrar progreso", function () {
            var date = S.prog.examDate;
            S.prog = blankProgress();
            S.prog.examDate = date;
            lsSet(LS_SESSION, null);
            saveProg();
            render();
          }, true);
        }
      }))));
  return root;
}

/* ============ 10. Vistas de sesión ============ */
function questionState(s, id, i) {
  var partes = ["Pregunta " + (i + 1)];
  if ((s.ans[id] || []).length) partes.push("respondida");
  if (s.flags[id]) partes.push("marcada");
  if (s.feedback && s.checked[id]) partes.push(isCorrect(s, id) ? "acertada" : "fallada");
  if (i === s.cur) partes.push("actual");
  return partes.join(", ");
}

function renderSession() {
  var s = S.session;
  var qid = s.qids[s.cur];
  var q = S.QI[qid];
  var checked = !!s.checked[qid];
  var show = s.feedback && checked;
  var root = h("div", { class: "stack" });
  var answered = Object.keys(s.ans).filter(function (k) { return (s.ans[k] || []).length; }).length;
  var timed = s.duration > 0;
  root.appendChild(h("div", { class: "exambar" },
    h("div", {},
      h("h2", { text: s.title }),
      h("div", { class: "small muted", text: "Pregunta " + (s.cur + 1) + " de " + s.qids.length + " · " + answered + " respondidas" })),
    h("div", { class: "row" },
      timed ? h("span", { class: "timer", id: "timer", role: "timer", "aria-live": "off", text: fmtTime(remaining()) }) : null,
      h("button", {
        class: "btn ghost", text: "Salir",
        onclick: function () {
          dialog("¿Salir de la sesión?", h("p", { class: "m0", text: timed
            ? "Puedes continuar después desde Inicio; el reloj seguirá corriendo. Si la descartas, no se guarda el intento."
            : "Lo que ya has corregido queda guardado." }),
          [
            {
              label: "Salir y continuar luego", primary: true, fn: function () {
                stopTimer();
                persistSession();
                S.session = null;
                go("inicio");
              }
            },
            {
              label: timed ? "Descartar intento" : "Terminar", fn: function () {
                if (timed) {
                  stopTimer();
                  S.session = null;
                  lsSet(LS_SESSION, null);
                  render();
                } else finishSession();
              }
            },
            { label: "Seguir" }
          ]);
        }
      }),
      h("button", {
        class: "btn primary", text: timed ? "Entregar" : "Terminar",
        onclick: function () {
          if (!timed) { finishSession(); return; }
          var blank = s.qids.length - answered;
          var fl = Object.keys(s.flags).filter(function (k) { return s.flags[k]; }).length;
          dialog("¿Entregar?", h("p", { class: "m0", text: (blank ? blank + " sin responder (no restan). " : "Todas respondidas. ") +
            (fl ? fl + " marcadas para revisar." : "") }),
          [{ label: "Entregar", primary: true, fn: finishSession }, { label: "Seguir revisando" }]);
        }
      }))));
  var layout = h("div", { class: "exam" });
  var card = h("article", { class: "qcard" });
  card.appendChild(h("div", { class: "qmeta" },
    h("span", { class: "chip", text: "Elige 1" }),
    !timed ? h("span", { class: "chip info", text: DN(q.d) }) : null,
    s.flags[qid] ? h("span", { class: "chip warn", text: "Marcada para revisar" }) : null,
    s.cur >= s.scored ? h("span", { class: "chip info", text: "Pregunta de reserva" }) : null));
  card.appendChild(h("p", { class: "qtext", tabindex: "-1", "data-key": "qtext", text: q.q }));
  var mine = s.ans[qid] || [];
  var ol = h("ol", { class: "opts" });
  s.order[qid].forEach(function (orig, pos) {
    var cls = "opt";
    if (mine.indexOf(orig) >= 0) cls += " sel";
    if (show) {
      if (q.a.indexOf(orig) >= 0) cls += " right";
      else if (mine.indexOf(orig) >= 0) cls += " wrong";
    }
    var estado = null;
    if (show && q.a.indexOf(orig) >= 0) estado = h("span", { class: "opt-state", text: "(correcta)" });
    else if (show && mine.indexOf(orig) >= 0) estado = h("span", { class: "opt-state", text: "(tu respuesta)" });
    ol.appendChild(h("li", {}, h("button", {
      class: cls, type: "button", disabled: show,
      "aria-pressed": mine.indexOf(orig) >= 0 ? "true" : "false",
      "data-key": "opt-" + orig,
      onclick: function () { toggle(orig); }
    },
    h("span", { class: "let", text: letters(pos) }),
    h("span", { text: q.o[orig] }),
    estado)));
  });
  card.appendChild(ol);
  if (show) {
    var ok = isCorrect(s, qid);
    card.appendChild(h("div", { class: "expl " + (ok ? "good" : "bad") },
      h("strong", { text: ok ? "Correcto." : "Incorrecto. Respuesta: " + q.a.map(function (o) { return letters(s.order[qid].indexOf(o)); }).join(" y ") }),
      q.e ? h("p", { text: q.e }) : null,
      h("p", { class: "small muted", text: (q.t ? "Tema: " + q.t + " · " : "") + q.id })));
    add(card, warnBox(q));
    card.appendChild(h("div", { class: "row" },
      h("button", {
        class: "btn small", text: S.prog.marks.indexOf(qid) >= 0 ? "Quitar marca" : "Marcar para repasar",
        "data-key": "mark",
        onclick: function () { toggleMark(qid); render(); }
      })));
  }
  card.appendChild(h("div", { class: "row between" },
    h("div", { class: "row" },
      h("button", { class: "btn", text: "← Anterior", disabled: s.cur === 0, "data-key": "nav-prev", onclick: function () { go2(s.cur - 1); } }),
      timed ? h("button", {
        class: "btn", text: s.flags[qid] ? "Quitar marca" : "Marcar para revisar",
        "data-key": "flag", onclick: toggleFlag
      }) : null),
    h("div", { class: "row" },
      s.feedback && !checked ? h("button", {
        class: "btn primary", text: "Comprobar", disabled: !mine.length,
        "data-key": "check", onclick: check
      }) : null,
      h("button", {
        class: "btn" + ((!s.feedback || checked) ? " primary" : ""),
        "data-key": "nav-next",
        text: s.cur === s.qids.length - 1 ? (timed ? "Ir a la primera" : "Ver resumen") : "Siguiente →",
        onclick: function () {
          if (s.cur === s.qids.length - 1) {
            if (timed) go2(0);
            else finishSession();
          } else go2(s.cur + 1);
        }
      }))));
  layout.appendChild(card);
  var side = h("aside", { class: "panel stack", style: "position:sticky;top:76px;gap:10px" }, h("h3", { text: "Hoja de respuestas" }));
  var g = h("div", { class: "qgrid" });
  s.qids.forEach(function (id, i) {
    var c = "";
    var a = s.ans[id] || [];
    if (s.feedback && s.checked[id]) c = isCorrect(s, id) ? "c" : "w";
    else if (a.length) c = "ans";
    if (s.flags[id]) c += " flag";
    if (i === s.cur) c += " cur";
    g.appendChild(h("button", {
      class: c,
      "aria-label": questionState(s, id, i),
      "aria-current": i === s.cur ? "true" : null,
      text: String(i + 1),
      "data-key": "q-" + i,
      onclick: function () { go2(i); }
    }));
  });
  side.appendChild(g);
  side.appendChild(h("div", { class: "legend" },
    s.feedback
      ? [h("span", {}, h("b", { class: "legend-good" }), "acierto"),
        h("span", {}, h("b", { class: "legend-bad" }), "fallo")]
      : [h("span", {}, h("b", { class: "legend-ans" }), "respondida"),
        h("span", {}, h("b", { class: "legend-flag" }), "marcada")]));
  layout.appendChild(side);
  root.appendChild(layout);
  return root;
}

function go2(i) {
  var s = S.session;
  if (!s) return;
  s.cur = Math.max(0, Math.min(s.qids.length - 1, i));
  persistSession();
  pendingFocus = "qtext";
  render();
  var c = document.querySelector(".qcard");
  if (c && c.getBoundingClientRect().top < 0) window.scrollTo(0, 0);
}

function toggle(orig) {
  var s = S.session;
  var qid = s.qids[s.cur];
  if (s.feedback && s.checked[qid]) return;
  s.ans[qid] = [orig];
  persistSession();
  pendingFocus = "opt-" + orig;
  render();
}

function toggleFlag() {
  var s = S.session;
  var qid = s.qids[s.cur];
  s.flags[qid] = !s.flags[qid];
  persistSession();
  pendingFocus = "flag";
  render();
}

function check() {
  var s = S.session;
  var qid = s.qids[s.cur];
  if (!(s.ans[qid] || []).length) return;
  s.checked[qid] = true;
  recordAnswer(qid, isCorrect(s, qid));
  saveProg();
  persistSession();
  pendingFocus = "nav-next";
  render();
}

function scaleBar(p) {
  var e = exam();
  var col = p >= e.target ? "var(--good)" : (p >= e.pass ? "var(--warn)" : "var(--bad)");
  return h("div", { class: "scale" },
    h("div", { class: "fill", style: "width:" + p + "%;background:" + col }),
    h("i", { class: "mark", style: "left:" + e.pass + "%" }),
    h("span", { class: "lab", style: "left:" + e.pass + "%", text: "aprobado " + e.pass + "%" }),
    h("i", { class: "mark", style: "left:" + e.target + "%;opacity:.5" }),
    h("span", { class: "lab", style: "left:" + Math.min(92, e.target + 7) + "%", text: "objetivo " + e.target + "%" }));
}

function renderResults() {
  var a = S.result.att;
  var s = S.result.sess;
  var e = exam();
  var root = h("div", { class: "stack spaced" });
  root.appendChild(h("section", { class: "panel stack" },
    h("div", { class: "sec-head m0" },
      h("h2", { text: (a.mode === "mock" ? setLabel(a.set) : "Examen a medida") + " · resultado" }),
      h("span", { class: "small muted", text: "Tiempo usado " + fmtTime(a.secs) + " de " + fmtTime(a.dur || 0) })),
    h("div", { class: "score" },
      h("div", {},
        h("div", { class: "big", text: a.pct + "%" }),
        h("div", { class: "small muted", text: a.c + " de " + a.t + " correctas" }),
        s.scored < s.qids.length ? h("div", { class: "small muted", text: "Las " + (s.qids.length - s.scored) + " de reserva no puntúan." }) : null),
      h("span", {
        class: "chip mid " + grade(a.pct),
        text: a.pct >= e.target ? "Por encima del objetivo" : (a.pct >= e.pass ? "Aprobado, por debajo del objetivo" : "No aprobado")
      }),
      scaleBar(a.pct))));
  var tb = h("tbody");
  domains().slice().sort(function (x, y) {
    var bx = a.by[x.k] || [0, 0];
    var by2 = a.by[y.k] || [0, 0];
    return pct(bx[0], bx[1]) - pct(by2[0], by2[1]);
  }).forEach(function (d) {
    var v = a.by[d.k] || [0, 0];
    if (!v[1]) return;
    var p = pct(v[0], v[1]);
    tb.appendChild(h("tr", {},
      h("td", { text: d.n }),
      h("td", { class: "num", text: v[0] + "/" + v[1] }),
      h("td", { style: "width:40%" }, h("div", { class: "bar " + grade(p) },
        h("span", { style: "width:" + p + "%" }),
        h("i", { class: "tick", style: "left:" + e.target + "%" }))),
      h("td", {}, h("button", {
        class: "btn small", text: "Practicar",
        onclick: function () { S.result = null; startPractice({ d: d.k }); }
      }))));
  });
  root.appendChild(h("section", { class: "panel" },
    h("h3", { style: "margin-bottom:8px", text: "Por parte (de peor a mejor)" }),
    h("div", { class: "table-scroll" }, h("table", { class: "ledger" }, tb))));
  var wrong = s.qids.filter(function (id) { return !isCorrect(s, id); });
  var flags = s.qids.filter(function (id) { return s.flags[id]; });
  var rv = h("section", { class: "panel" });
  rv.appendChild(h("div", { class: "sec-head" },
    h("h2", { text: "Revisión" }),
    sel([["Falladas (" + wrong.length + ")", "wrong"], ["Marcadas (" + flags.length + ")", "flag"], ["Todas (" + s.qids.length + ")", "all"]],
      S.ui.reviewFilter, function (v) { S.ui.reviewFilter = v; render(); }, "Filtro")));
  var ids = S.ui.reviewFilter === "wrong" ? wrong : (S.ui.reviewFilter === "flag" ? flags : s.qids);
  if (!ids.length) rv.appendChild(h("p", { class: "muted", text: "Nada que mostrar con este filtro." }));
  ids.forEach(function (id) {
    var q = S.QI[id];
    var mine = s.ans[id] || [];
    var ok = isCorrect(s, id);
    var n = s.qids.indexOf(id) + 1;
    var it = h("div", { class: "item" },
      h("div", { class: "qmeta" },
        h("span", { class: "chip " + (ok ? "good" : "bad"), text: (ok ? "Correcta" : (mine.length ? "Fallada" : "En blanco")) + " · " + n + (n > s.scored ? " (reserva)" : "") }),
        h("span", { class: "chip info", text: DN(q.d) })),
      h("p", { class: "qtext", text: q.q }));
    it.appendChild(optionList(q, s.order[id], mine, true));
    it.appendChild(h("div", { class: "expl " + (ok ? "good" : "bad") },
      q.e ? h("p", { class: "m0", text: q.e }) : null,
      h("p", { class: "small muted", text: (q.t ? "Tema: " + q.t + " · " : "") + q.id })));
    add(it, warnBox(q));
    it.appendChild(h("div", { class: "row" },
      h("button", {
        class: "btn small", text: markText(id),
        onclick: function () { toggleMark(id); render(); }
      })));
    rv.appendChild(it);
  });
  root.appendChild(rv);
  root.appendChild(h("div", { class: "row" },
    h("button", { class: "btn primary", text: "Volver", onclick: function () { S.result = null; render(); window.scrollTo(0, 0); } }),
    wrong.length ? h("button", {
      class: "btn", text: "Repasar ahora los fallos",
      onclick: function () { S.result = null; startReview(); }
    }) : null));
  return root;
}

function renderPracticeDone() {
  var r = S.result;
  var p = pct(r.c, r.t);
  return h("section", { class: "panel stack" },
    h("h2", { text: r.title }),
    r.t ? h("div", { class: "score" },
      h("div", {}, h("div", { class: "big", text: p + "%" }), h("div", { class: "small muted", text: r.c + " correctas de " + r.t + " corregidas" })),
      scaleBar(p)) : h("p", { class: "muted", text: "No corregiste ninguna pregunta." }),
    h("p", { class: "muted m0", text: "Las falladas pasan a Repaso de fallos." }),
    h("div", { class: "row" },
      h("button", { class: "btn primary", text: "Volver", onclick: function () { S.result = null; render(); } }),
      S.prog.review.length ? h("button", {
        class: "btn", text: "Repasar fallos",
        onclick: function () { S.result = null; startReview(); }
      }) : null));
}

/* ============ 11. Teclado ============ */
document.addEventListener("keydown", function (e) {
  if ($("dialogRoot").firstChild) return; // el <dialog> nativo gestiona Escape y el foco
  var t = e.target && e.target.tagName;
  if (t === "INPUT" || t === "SELECT" || t === "TEXTAREA") return;
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  if (S.session && !S.result) {
    var s = S.session;
    var qid = s.qids[s.cur];
    if (/^[1-4]$/.test(e.key)) {
      var pos = parseInt(e.key, 10) - 1;
      var ord = s.order[qid];
      if (pos < ord.length) { toggle(ord[pos]); e.preventDefault(); }
    } else if (e.key === "ArrowRight") { go2(s.cur + 1); e.preventDefault(); }
    else if (e.key === "ArrowLeft") { go2(s.cur - 1); e.preventDefault(); }
    else if ((e.key === "f" || e.key === "F") && s.duration) toggleFlag();
    else if (e.key === "Enter" && t !== "BUTTON" && s.feedback && !s.checked[qid] && (s.ans[qid] || []).length) check();
    return;
  }
  if (S.pack && S.view === "tarjetas" && !S.result && (e.key === " " || e.key === "Enter") && t !== "BUTTON") {
    S.ui.cards.flip = !S.ui.cards.flip;
    render();
    e.preventDefault();
  }
});

/* ============ 12. Arranque ============ */
boot();
