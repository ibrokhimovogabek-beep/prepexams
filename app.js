{
/* ================= utilities ================= */
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fmtIn = s => s.replace(/`([^`]+)`/g, (m, c) => "<code>" + esc(c).replace(/\n/g, "<br>") + "</code>");
const fmt = s => String(s).split(/```\n?/).map((p, i) => i % 2 ? '<pre class="cb">' + esc(p.replace(/\n$/, "")) + "</pre>" : fmtIn(p).replace(/\n/g, " ")).join("");
const plain = s => String(s).replace(/<[^>]+>/g, "").replace(/`/g, "").replace(/&gt;/g, ">").replace(/&lt;/g, "<").replace(/&amp;/g, "&");
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const DAY = 864e5;
const pad = n => String(n).padStart(2, "0");
const iso = d => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
const parseD = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
const today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
const MON = ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avgust", "sentabr", "oktabr", "noyabr", "dekabr"];
const WD = ["Yakshanba", "Dushanba", "Seshanba", "Chorshanba", "Payshanba", "Juma", "Shanba"];
const dstr = d => d.getDate() + "-" + MON[d.getMonth()];
const daysTo = d => Math.round((d - today()) / DAY);
const L = "ABCD";
const ICON = {
  home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  book: '<path d="M4 4.5A1.5 1.5 0 0 1 5.5 3H20v15H5.5A1.5 1.5 0 0 0 4 19.5zM4 19.5A1.5 1.5 0 0 0 5.5 21H20"/>',
  cal: '<rect x="3" y="4.5" width="18" height="16.5" rx="2"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/>',
  rep: '<path d="M4 12a8 8 0 0 1 13.7-5.6L20 9M20 4v5h-5M20 12a8 8 0 0 1-13.7 5.6L4 15M4 20v-5h5"/>',
  play: '<path d="M7 5v14l11-7z"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'
};
const ic = n => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICON[n] + "</svg>";

/* ================= data model ================= */
PX.ext.forEach(([id, m]) => { const s = PX.list.find(x => x.id === id); if (!s) return; Object.keys(m).forEach(k => { const t = s.topics[+k - 1]; if (!t) return; t.q = (t.q || []).concat(m[k].q || []); t.o = (t.o || []).concat(m[k].o || []); }); });
const SUBJ = PX.list;
const SM = {}; SUBJ.forEach(s => SM[s.id] = s);
const ITEMS = [], IM = {};
SUBJ.forEach(s => s.topics.forEach((t, ti) => {
  (t.q || []).forEach((x, j) => { const it = { id: s.id + "." + ti + "." + j, s: s.id, ti, type: x[1] ? "mc" : "num", text: x[0], opts: x[1], ans: x[2], exp: x[3] }; ITEMS.push(it); IM[it.id] = it; });
  (t.o || []).forEach((x, j) => { const it = { id: s.id + "." + ti + ".o" + j, s: s.id, ti, type: "oral", text: x[0], keys: x[1] }; ITEMS.push(it); IM[it.id] = it; });
}));
const tItems = (s, ti, oral) => ITEMS.filter(x => x.s === s && x.ti === ti && (oral ? x.type === "oral" : x.type !== "oral"));

/* ================= state & persistence ================= */
const KEY = "prepexams_v1";
const fresh = () => ({ v: 1, t: 0, name: "", start: "2026-08-31", goal: 20, hide: {}, dates: {}, q: {}, read: {}, days: {}, ex: [] });
let S = fresh();
try { const raw = localStorage.getItem(KEY); if (raw) S = Object.assign(fresh(), JSON.parse(raw)); } catch (e) {}
let remote = null, saveTimer = null, writing = false, pending = false;
function save() {
  S.t = Date.now();
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
  clearTimeout(saveTimer); saveTimer = setTimeout(pushRemote, 1500);
}
async function pushRemote() {
  if (!remote) return;
  if (writing) { pending = true; return; }
  writing = true;
  try { await remote.set({ json: JSON.stringify(S), t: S.t }); setSync("Hisobingizga saqlandi"); }
  catch (e) { setSync("Shu qurilmada saqlanmoqda"); }
  writing = false; if (pending) { pending = false; pushRemote(); }
}
const setSync = t => { const el = $("#sync"); if (el) el.textContent = t; };
(async () => {
  try {
    if (!window.claude || !claude.use) return;
    const [db, user] = await Promise.all([claude.use("db"), claude.use("user")]);
    if (!db || !user) return;
    const id = await user.id(); if (!id) return;
    const ref = db.collection("data/users/" + id).doc("prepexams");
    let snap = await ref.get();
    const data = snap && typeof snap.data === "function" ? snap.data() : snap;
    remote = ref;
    if (data && data.json && (data.t || 0) > (S.t || 0)) {
      S = Object.assign(fresh(), JSON.parse(data.json));
      try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
      route();
    } else if (S.t) pushRemote();
    setSync("Hisobingizga saqlanmoqda");
  } catch (e) {}
})();

/* ================= FSRS (v4.5 parameters) ================= */
const W = [0.4, 0.6, 2.4, 5.8, 4.93, 0.94, 0.86, 0.01, 1.49, 0.14, 0.94, 2.18, 0.05, 0.34, 1.26, 0.29, 2.61];
const R = (t, s) => Math.pow(1 + 19 / 81 * t / s, -0.5);
const clampD = d => Math.min(10, Math.max(1, d));
function schedule(st, g, now) {
  if (!st.S) { st.S = W[g - 1]; st.D = clampD(W[4] - Math.exp(W[5] * (g - 1)) + 1); }
  else {
    const t = Math.max(0, (now - st.lr) / DAY), r = R(t, st.S);
    if (g === 1) st.S = Math.min(st.S, W[11] * Math.pow(st.D, -W[12]) * (Math.pow(st.S + 1, W[13]) - 1) * Math.exp((1 - r) * W[14]));
    else st.S = st.S * (1 + Math.exp(W[8]) * (11 - st.D) * Math.pow(st.S, -W[9]) * (Math.exp((1 - r) * W[10]) - 1) * (g === 2 ? W[15] : 1) * (g === 4 ? W[16] : 1));
    const d0 = W[4] - Math.exp(W[5] * 2) + 1;
    st.D = clampD(W[7] * d0 + (1 - W[7]) * (st.D - W[6] * (g - 3)));
  }
  st.S = Math.max(0.1, st.S);
  let ivl = g === 1 ? 10 / 1440 : Math.max(1, Math.round(st.S));
  const nx = nextControlDate(IM[st.id] ? IM[st.id].s : null, IM[st.id] ? IM[st.id].ti : null);
  if (nx && g > 1) { const left = (nx - now) / DAY; if (left > 1 && ivl > left - 1) ivl = Math.max(1, Math.floor(left - 1)); }
  st.lr = now; st.due = now + ivl * DAY;
}
function record(it, ok, g, ms) {
  const st = S.q[it.id] || (S.q[it.id] = { id: it.id, n: 0, c: 0 });
  st.n++; if (ok) st.c++; st.last = ok ? 1 : 0; st.ms = ms || st.ms;
  schedule(st, g, Date.now());
  const k = iso(today()); const d = S.days[k] || (S.days[k] = { a: 0, r: 0 }); d.a++;
  save();
}
const retention = st => st && st.S ? R(Math.max(0, (Date.now() - st.lr) / DAY), st.S) : 0;

/* ================= calendar ================= */
const semStart = () => { const d = parseD(S.start); const wd = (d.getDay() + 6) % 7; return new Date(d - wd * DAY); };
function ctrlDate(s, c) {
  const o = S.dates[s.id + ":" + c.k]; if (o) return parseD(o);
  if (c.date) return parseD(c.date);
  return new Date(+semStart() + (c.week * 7 - 1) * DAY);
}
const visible = () => SUBJ.filter(s => !S.hide[s.id]);
function allControls() {
  const out = [];
  visible().forEach(s => s.controls.forEach(c => out.push({ s, c, d: ctrlDate(s, c), topics: c.topics === "all" ? s.topics.map((x, i) => i + 1) : c.topics })));
  return out.sort((a, b) => a.d - b.d);
}
const upcoming = () => allControls().filter(x => daysTo(x.d) >= 0);
function nextControlDate(sid, ti) {
  if (!sid) return null; const s = SM[sid]; let best = null;
  s.controls.forEach(c => { const tp = c.topics === "all" ? null : c.topics; if (tp && !tp.includes(ti + 1)) return; const d = ctrlDate(s, c); if (d >= today() && (!best || d < best)) best = d; });
  return best ? +best : null;
}
const currentWeek = () => Math.floor((today() - semStart()) / DAY / 7) + 1;

/* ================= mastery ================= */
const LV = [0, 0.25, 0.5, 0.8, 1], LVN = ["Boshlanmagan", "Urinilgan", "Tanish", "Yaxshi", "O'zlashtirilgan"];
function topicStat(sid, ti) {
  const its = tItems(sid, ti); let tried = 0, right = 0, sS = 0, rr = 0;
  its.forEach(it => { const st = S.q[it.id]; if (st) { tried++; right += st.last; sS += st.S || 0; rr += retention(st); } });
  const acc = tried ? right / tried : 0, cov = its.length ? tried / its.length : 0;
  let lv = 0;
  if (tried) { lv = 1; if (acc >= 0.7 && cov >= 0.4) lv = 2; if (acc >= 0.85 && cov >= 0.8) lv = 3; if (lv === 3 && sS / tried >= 7) lv = 4; }
  const ret = tried ? rr / tried : 0;
  return { total: its.length, tried, acc, cov, lv, ret, ready: Math.round(100 * (0.7 * LV[lv] + 0.3 * ret * cov)), read: !!S.read[sid + "-" + ti] };
}
const avg = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0;
const subjReady = sid => Math.round(avg(SM[sid].topics.map((t, i) => topicStat(sid, i).ready)));
const ctrlReady = x => Math.round(avg(x.topics.map(n => topicStat(x.s.id, n - 1).ready)));
const lvHtml = lv => '<span class="lv" aria-label="' + LVN[lv] + '">' + [1, 2, 3, 4].map(n => "<i" + (lv >= n ? ' class="on"' : "") + "></i>").join("") + "</span>";
const dueItems = () => { const now = Date.now(); return ITEMS.filter(it => !S.hide[it.s] && S.q[it.id] && S.q[it.id].due <= now).sort((a, b) => S.q[a.id].due - S.q[b.id].due); };
const wrongItems = () => ITEMS.filter(it => !S.hide[it.s] && it.type !== "oral" && S.q[it.id] && S.q[it.id].last === 0);

/* ================= shell ================= */
const view = $("#view");
const FIN = SUBJ.find(s => s.final);
const NAV = [["bugun", "Bugun", "home"], ["nazorat", "Nazoratlar", "target"], ["fanlar", "Fanlar", "book"], ["kalendar", "Kalendar", "cal"], ["takror", "Takrorlash", "rep"]];
function shell(active) {
  const due = dueItems().length;
  const b = k => k === "takror" && due ? '<span class="badge">' + due + "</span>" : "";
  $("#railnav").innerHTML = NAV.map(([k, n, i]) => '<a class="nav" href="#' + k + '"' + (active === k ? ' aria-current="page"' : "") + ">" + ic(i) + n + b(k) + "</a>").join("");
  $("#tabbar").innerHTML = NAV.filter(([k]) => k !== "kalendar").map(([k, n, i]) => '<a href="#' + k + '"' + (active === k ? ' aria-current="page"' : "") + ">" + ic(i) + n + b(k) + "</a>").join("") + '<a href="#sozlama">' + ic("gear") + "Sozlama</a>";
  $("#setBtn").innerHTML = ic("gear") + "Sozlamalar";
}
function toast(t) { const el = document.createElement("div"); el.className = "toast"; el.textContent = t; document.body.appendChild(el); setTimeout(() => el.remove(), 2200); }
let P = null, E = null, O = null, LAST = null, timerId = null;

function route() {
  const h = (location.hash || "#bugun").slice(1);
  clearInterval(timerId);
  if (typeof TTS !== "undefined") TTS.stop();
  if (h !== "gapirish" && typeof recStop === "function") recStop();
  if (h === "sozlama") { openSettings(); history.replaceState(null, "", "#bugun"); return route(); }
  if (h.startsWith("fan-") && SM[h.slice(4)]) { shell("fanlar"); return vSubject(h.slice(4)); }
  if (h.startsWith("mavzu-")) { const m = h.match(/^mavzu-(\w+)-(\d+)$/); if (m && SM[m[1]] && SM[m[1]].topics[m[2] - 1]) { shell("fanlar"); return vTopic(m[1], +m[2] - 1); } }
  if (h === "mashq" && P) { shell(""); return vPractice(); }
  if (h === "imtihon" && E) { shell(""); return vExam(); }
  if (h === "ogzaki" && O) { shell(""); return vOral(); }
  if (h === "natija" && LAST) { shell(""); return vResult(); }
  if (h === "tinglash" && LS) { shell(""); return vListenRun(); }
  if (h === "gapirish" && SP) { shell(""); return vSpeakRun(); }
  if (h.startsWith("prep-") && PM[h.slice(5)]) { shell("nazorat"); return vPrep(h.slice(5)); }
  if (h === "yakuniy" && FIN) { shell("nazorat"); return vFinal(); }
  const k = ["fanlar", "kalendar", "takror", "nazorat"].includes(h) ? h : "bugun";
  shell(k);
  ({ bugun: vToday, nazorat: vHub, fanlar: vSubjects, kalendar: vCalendar, takror: vReview })[k]();
}
window.addEventListener("hashchange", () => { route(); window.scrollTo(0, 0); });
const go = h => { if (location.hash === "#" + h) route(); else location.hash = h; };

/* ================= TODAY ================= */
function plan() {
  const tasks = [], dk = iso(today()), day = S.days[dk] || { a: 0, r: 0 };
  const due = dueItems();
  if (due.length) tasks.push({ t: "Takrorlash navbati", s: due.length + " ta savol · ~" + Math.max(2, Math.ceil(due.length * 0.4)) + " daq", run: () => startPractice(due.slice(0, 40), "Takrorlash", "takror") });
  else if (day.r) tasks.push({ t: "Takrorlash navbati", s: "Bugungi takrorlash bajarildi", done: true });
  const up = upcoming().filter(x => x.topics.length);
  const nx = up[0];
  if (nx) {
    const ranked = nx.topics.map(n => ({ n, st: topicStat(nx.s.id, n - 1) })).sort((a, b) => a.st.ready - b.st.ready);
    const w = ranked[0];
    if (w && w.st.ready < 85) {
      const tt = nx.s.topics[w.n - 1].t;
      if (!w.st.read) tasks.push({ t: nx.s.short + " — " + tt, s: "Nazariya · ~6 daq · " + nx.c.k + " uchun", run: () => go("mavzu-" + nx.s.id + "-" + w.n) });
      else tasks.push({ t: nx.s.short + " — " + tt, s: "Mavzu testi · " + w.st.total + " savol · " + nx.c.k + " uchun", run: () => startTopic(nx.s.id, w.n - 1) });
    }
    const w2 = ranked[1];
    if (w2 && w2.st.ready < 85) tasks.push({ t: nx.s.short + " — " + nx.s.topics[w2.n - 1].t, s: "Mavzu testi · " + w2.st.total + " savol", run: () => startTopic(nx.s.id, w2.n - 1) });
    if (/og'zaki|kollokvium|oral/i.test(nx.c.form)) {
      const or = ITEMS.filter(it => it.type === "oral" && it.s === nx.s.id && nx.topics.includes(it.ti + 1));
      if (or.length) tasks.push({ t: nx.s.short + " — og'zaki mashq", s: "3 ta savol, namuna fikrlar bilan · " + nx.c.k, run: () => startOral(shuffle(or).slice(0, 3), nx.s.short + " · " + nx.c.k) });
    }
    if (daysTo(nx.d) <= 7 && !S.ex.some(e => e.s === nx.s.id && e.k === nx.c.k && Date.now() - e.at < 3 * DAY)) tasks.push({ t: nx.c.k + " simulyatsiyasi", s: nx.s.short + " · " + Math.min(25, nx.topics.length * 3) + " savol, taymer bilan", run: () => startExam(nx.s.id, nx.c.k) });
  }
  const weak = [];
  visible().forEach(s => s.topics.forEach((t, i) => { const st = topicStat(s.id, i); if (st.tried >= 3 && st.acc < 0.6) weak.push({ s, i, st }); }));
  weak.sort((a, b) => a.st.acc - b.st.acc);
  if (weak[0] && tasks.length < 5) { const w = weak[0]; tasks.push({ t: "Kuchsiz mavzu: " + w.s.topics[w.i].t, s: w.s.short + " · aniqlik " + Math.round(w.st.acc * 100) + "%", run: () => startTopic(w.s.id, w.i) }); }
  return tasks.slice(0, 5);
}
function streak() {
  let n = 0, d = today(); const ok = k => (S.days[k] || {}).a >= 10;
  if (!ok(iso(d))) d = new Date(+d - DAY);
  while (ok(iso(d))) { n++; d = new Date(+d - DAY); }
  return n;
}
function vToday() {
  const d = today(), day = S.days[iso(d)] || { a: 0 }, up = upcoming(), nx = up[0];
  const ready = Math.round(avg(visible().map(s => subjReady(s.id))));
  const tasks = plan(); let firstOpen = tasks.findIndex(t => !t.done);
  const wk = [...Array(7)].map((_, i) => { const x = new Date(+d - ((d.getDay() + 6) % 7 - i) * DAY); const a = (S.days[iso(x)] || {}).a || 0; return '<div><i class="' + (a >= 10 ? "on" : a ? "part" : "") + '"></i>' + ["Du", "Se", "Ch", "Pa", "Ju", "Sh", "Ya"][i] + "</div>"; }).join("");
  const soon = up.slice(0, 4).map(x => { const n = daysTo(x.d); return '<a class="ev" href="#fan-' + x.s.id + '" style="text-decoration:none;color:inherit"><span class="tx"><b>' + esc(x.s.short) + " · " + esc(x.c.k) + '</b><span class="muted small"> ' + esc(x.c.form) + "</span></span>" + '<span class="pill ' + (n <= 3 ? "ba" : n <= 7 ? "wa" : "mu") + '">' + (n === 0 ? "bugun" : n + " kun") + '</span><span class="small muted num">' + ctrlReady(x) + "%</span></a>"; }).join("");
  view.innerHTML = '<div class="top"><div><div class="eyebrow">' + WD[d.getDay()] + ", " + dstr(d) + " · " + currentWeek() + '-hafta</div><h1 class="h1">' + (S.name ? "Salom, " + esc(S.name) : "Bugungi reja") + '</h1></div><button class="btn gh sm" type="button" data-act="settings">' + ic("gear") + "Sozlamalar</button></div>" +
    '<div class="grid g3 stats">' +
    (nx ? '<div class="card hero"><div class="lab">' + esc(nx.s.short) + " · " + esc(nx.c.k) + ' gacha</div><div class="big" style="margin:8px 0 6px">' + daysTo(nx.d) + '<span class="unit">kun</span></div><div class="lab">' + dstr(nx.d) + " · " + esc(nx.c.form) + " · " + nx.c.ball + " ball</div></div>" : '<div class="card hero"><div class="lab">Yaqin nazorat yo\'q</div><div class="big" style="margin:8px 0">—</div></div>') +
    '<div class="card"><div class="muted small">Umumiy tayyorlik</div><div class="big num" style="margin:8px 0 0;color:var(--br)">' + ready + '<span class="unit" style="color:var(--mut)">/100</span></div><div class="meter"><i style="width:' + ready + '%"></i></div></div>' +
    '<div class="card"><div class="muted small">Kunlik maqsad</div><div class="big num" style="margin:8px 0 0">' + Math.min(day.a, 999) + '<span class="unit" style="color:var(--mut)">/' + S.goal + ' savol</span></div><div class="meter"><i style="width:' + Math.min(100, day.a / S.goal * 100) + '%;background:var(--ok)"></i></div></div></div>' +
    '<div class="row" style="justify-content:space-between;margin-top:20px"><b>Qolgan nazoratlar</b><a href="#nazorat" class="small" style="color:var(--br);font-weight:700">Hammasi →</a></div><div class="grid g2" style="margin-top:10px">' + sortedPrep().slice(0, 4).map(p => { const r = prepReady(p); return '<a class="task" href="#prep-' + p.id + '" style="text-decoration:none"><span class="n">' + r + '</span><span class="tx"><b>' + esc(p.t) + '</b><span class="muted small">' + esc(p.sub) + (prepDate(p) ? " · " + dstr(prepDate(p)) : "") + " · " + r + "% tayyor" + '</span></span><span class="go">→</span></a>'; }).join("") + "</div>" +
    '<h2 class="h2">Bugun nima qilamiz</h2>' +
    (tasks.length ? tasks.map((t, i) => '<button type="button" class="task ' + (t.done ? "done" : i === firstOpen ? "now" : "") + '" data-task="' + i + '"' + (t.done ? " disabled" : "") + '><span class="n">' + (t.done ? "✓" : i + 1) + '</span><span class="tx"><b>' + esc(t.t) + '</b><span class="muted small">' + esc(t.s) + "</span></span>" + (t.done ? "" : '<span class="go">Boshlash →</span>') + "</button>").join("") : '<div class="empty">Hammasi bajarildi. Xohlasangiz, istalgan fandan aralash mashq qiling.</div>') +
    '<div class="grid g2" style="margin-top:20px"><div class="card"><div class="row" style="justify-content:space-between"><b>Yaqin nazoratlar</b><a href="#kalendar" class="small" style="color:var(--br);font-weight:700">Kalendar →</a></div><div style="margin-top:12px">' + (soon || '<div class="muted">Nazoratlar yo\'q</div>') + "</div></div>" +
    '<div class="card"><b>Faollik</b><div class="row" style="margin-top:10px;gap:22px"><div><div class="big num" style="font-size:32px">' + streak() + '</div><div class="muted tiny">kunlik seriya</div></div><div><div class="big num" style="font-size:32px">' + Object.keys(S.q).length + '</div><div class="muted tiny">savol ishlangan</div></div></div><div class="week">' + wk + '</div><div class="muted tiny" style="margin-top:8px">Seriya kuniga kamida 10 ta savol ishlaganda o\'sadi.</div></div></div>';
  view.onclick = e => { const b = e.target.closest("[data-task]"); if (b) tasks[+b.dataset.task].run(); if (e.target.closest('[data-act="settings"]')) openSettings(); };
}


/* ================= FINAL EXAM (yakuniy) ================= */
function pickFor(sid, tps, per) {
  const out = [];
  tps.forEach(t => {
    const its = tItems(sid, t - 1), rank = it => { const st = S.q[it.id]; return !st ? 1 : st.last === 0 ? 0 : st.due <= Date.now() ? 2 : 3; };
    const g = [0, 1, 2, 3].map(r => shuffle(its.filter(it => rank(it) === r)));
    out.push(...[].concat(...g).slice(0, per));
  });
  return shuffle(out);
}
function binomTail(n, k, p) { let s = 0; for (let i = k; i <= n; i++) { let c = 1; for (let j = 0; j < i; j++) c = c * (n - j) / (j + 1); s += c * Math.pow(p, i) * Math.pow(1 - p, n - i); } return s; }
function finalPlan(F) {
  const ed = parseD(F.final.date), k = daysTo(ed), N = F.topics.length, all = F.topics.map((x, i) => i + 1);
  if (k <= 0) return [];
  const days = [], learn = Math.max(1, k - 1);
  for (let d = 0; d < k; d++) {
    const date = new Date(+today() + d * DAY);
    if (k > 1 && d === k - 1) { days.push({ date, last: true, tps: [], mock: true }); continue; }
    const a = Math.floor(d * N / learn), b = Math.floor((d + 1) * N / learn);
    days.push({ date, tps: k === 1 ? [] : all.slice(a, b), mock: k === 1 || d % 2 === 1 });
  }
  return days;
}
function vFinal() {
  const F = FIN, sid = F.id, fi = F.final, ed = parseD(fi.date), k = daysTo(ed), need = Math.ceil(fi.target / fi.ball * fi.n);
  const sts = F.topics.map((t, i) => topicStat(sid, i));
  const triedAll = sts.reduce((a, x) => a + x.tried, 0), totalQ = sts.reduce((a, x) => a + x.total, 0);
  const pT = sts.map(x => x.tried >= 3 ? x.acc : null), known = pT.filter(x => x !== null);
  const pEst = known.length ? avg(pT.map(x => x === null ? Math.min(0.5, avg(known)) : x)) : null;
  const mocks = S.ex.filter(e => e.s === sid && e.tag === "full");
  const lastM = mocks[mocks.length - 1];
  const estBall = pEst === null ? null : Math.round(pEst * fi.ball * 10) / 10;
  const prob = pEst === null ? null : Math.round(binomTail(fi.n, need, Math.min(0.999, pEst)) * 100);
  const wrong = wrongItems().filter(it => it.s === sid);
  const weak = sts.map((x, i) => ({ i, x })).sort((a, b) => (a.x.tried ? a.x.acc : -1) - (b.x.tried ? b.x.acc : -1) || a.x.cov - b.x.cov).slice(0, 3).map(o => o.i + 1);
  const plan = finalPlan(F);
  const dayDone = d => d.tps.length ? d.tps.every(t => { const st = sts[t - 1]; return st.tried >= Math.min(12, st.total) && st.acc >= 0.85; }) : false;
  const col = v => v >= 0.95 ? "var(--ok)" : v >= 0.8 ? "var(--wa)" : "var(--ba)";
  const head = '<div class="top"><div><div class="eyebrow">Yakuniy nazorat · ' + WD[ed.getDay()] + ", " + dstr(ed) + '</div><h1 class="h1">Python — yakuniy nazorat</h1><p class="lead">' + fi.n + " ta savol · " + fi.ball + " ball. Maqsad — <b>" + fi.target + "+ ball</b>, ya'ni kamida <b>" + need + " ta</b> to'g'ri javob (" + Math.round(need / fi.n * 100) + "%). Xatoga atigi " + (fi.n - need) + " ta joy bor.</p></div></div>";
  const stats = '<div class="grid g3 stats">' +
    '<div class="card hero"><div class="lab">Imtihongacha</div><div class="big" style="margin:8px 0 6px">' + (k > 0 ? k + '<span class="unit">kun</span>' : k === 0 ? "Bugun" : "O'tdi") + '</div><div class="lab">' + dstr(ed) + " · " + fi.min + " daqiqa (taxminiy)</div></div>" +
    '<div class="card"><div class="muted small">Prognoz ball</div><div class="big num" style="margin:8px 0 0;color:var(--br)">' + (estBall === null ? "—" : estBall) + '<span class="unit" style="color:var(--mut)">/' + fi.ball + '</span></div><div class="meter"><i style="width:' + (estBall === null ? 0 : estBall / fi.ball * 100) + '%;background:' + (estBall === null ? "var(--br)" : col(estBall / fi.ball)) + '"></i></div><div class="tiny muted" style="margin-top:8px">' + (pEst === null ? "Prognoz uchun har mavzudan kamida 3 tadan savol ishlang." : known.length < F.topics.length ? "Taxminiy: " + (F.topics.length - known.length) + " ta mavzu hali ishlanmagan." : "Mavzular bo'yicha oxirgi javoblaringizdan hisoblangan.") + "</div></div>" +
    '<div class="card"><div class="muted small">' + fi.target + '+ olish ehtimoli</div><div class="big num" style="margin:8px 0 0">' + (prob === null ? "—" : prob + '<span class="unit" style="color:var(--mut)">%</span>') + '</div><div class="tiny muted" style="margin-top:8px">' + (lastM ? "Oxirgi to'liq simulyatsiya: <b>" + Math.round(lastM.sc / lastM.n * fi.ball * 10) / 10 + " ball</b> (" + lastM.sc + "/" + lastM.n + ")" : "Hali to'liq simulyatsiya topshirilmagan.") + " · Ishlangan: " + triedAll + "/" + totalQ + "</div></div></div>";
  const acts = '<div class="grid g2" style="margin-top:12px">' +
    '<button type="button" class="task now" data-full><span class="n">60</span><span class="tx"><b>To\'liq simulyatsiya</b><span class="muted small">' + fi.n + " savol · " + fi.min + " daqiqa · ball bilan baholanadi</span></span><span class=\"go\">Boshlash →</span></button>" +
    '<button type="button" class="task" data-quick><span class="n">20</span><span class="tx"><b>Tezkor aralash test</b><span class="muted small">14 mavzudan 20 savol · 20 daqiqa</span></span><span class="go">Boshlash →</span></button>' +
    '<button type="button" class="task" data-weak><span class="n">!</span><span class="tx"><b>Kuchsiz mavzular</b><span class="muted small">' + weak.map(t => esc(F.topics[t - 1].t)).join(" · ") + "</span></span><span class=\"go\">Mashq →</span></button>" +
    '<button type="button" class="task" data-wrong' + (wrong.length ? "" : " disabled") + '><span class="n">' + wrong.length + '</span><span class="tx"><b>Xatolarim</b><span class="muted small">' + (wrong.length ? "Oxirgi marta xato qilingan savollar" : "Hozircha xato yo'q") + "</span></span>" + (wrong.length ? '<span class="go">Qayta ishlash →</span>' : "") + "</button></div>";
  const planH = plan.length ? '<h2 class="h2">' + k + ' kunlik reja</h2><div class="list">' + plan.map((d, j) => { const isT = j === 0, done = dayDone(d);
    const what = d.last ? "Kuchsiz mavzular, xatolar va yakuniy simulyatsiya" : d.tps.length ? d.tps.map(t => t + ". " + F.topics[t - 1].t).join(" · ") : "To'liq simulyatsiya va xatolar ustida ishlash";
    const prog = d.tps.length ? Math.round(avg(d.tps.map(t => Math.min(1, sts[t - 1].tried / Math.min(12, sts[t - 1].total)))) * 100) : null;
    return '<div class="li' + (isT ? " now" : "") + '" style="' + (isT ? "border-color:var(--br)" : "") + '"><div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:10px"><div style="min-width:0;flex:1"><div class="small muted">' + (isT ? "<b style=\"color:var(--br)\">Bugun</b> · " : "") + WD[d.date.getDay()] + ", " + dstr(d.date) + (done ? ' · <span style="color:var(--okt)">✓ bajarildi</span>' : "") + '</div><div style="font-weight:600;margin:4px 0">' + esc(what) + "</div>" + (prog !== null ? '<div class="meter" style="max-width:320px"><i style="width:' + prog + '%"></i></div>' : "") + '</div><div class="row" style="gap:6px">' + (d.tps.length ? '<button type="button" class="btn sm' + (isT ? "" : " gh") + '" data-day="' + j + '">Mashq · ' + d.tps.length * 12 + "</button>" : "") + (d.last ? '<button type="button" class="btn sm gh" data-weak>Kuchsizlar</button>' : "") + (d.mock ? '<button type="button" class="btn sm' + (d.tps.length ? " gh" : "") + '" data-full>Simulyatsiya</button>' : "") + "</div></div></div>"; }).join("") + "</div>" : "";
  const rows = F.topics.map((t, i) => { const st = sts[i], a = st.tried ? Math.round(st.acc * 100) : null;
    return '<div class="li"><div class="row" style="justify-content:space-between;gap:12px;flex-wrap:wrap"><div style="min-width:0;flex:1"><div style="font-weight:600">' + (i + 1) + ". " + esc(t.t) + '</div><div class="small muted">' + st.tried + "/" + st.total + " ishlangan" + (a !== null ? ' · aniqlik <b style="color:' + col(st.acc) + '">' + a + "%</b>" : "") + '</div><div class="meter" style="max-width:320px"><i style="width:' + Math.round(st.cov * 100) + "%;background:" + (a === null ? "var(--br)" : col(st.acc)) + '"></i></div></div><div class="row" style="gap:6px"><a class="btn sm gh" href="#mavzu-' + sid + "-" + (i + 1) + '">Nazariya</a><button type="button" class="btn sm" data-tp="' + (i + 1) + '">Mashq</button></div></div></div>'; }).join("");
  const hist = mocks.length ? '<div class="card" style="margin-top:12px"><b>Simulyatsiyalar tarixi</b><div class="spark" style="margin-top:14px;height:70px">' + mocks.slice(-12).map(m => { const b = m.sc / m.n * fi.ball; return '<i title="' + Math.round(b * 10) / 10 + ' ball" style="height:' + Math.max(6, b / fi.ball * 100) + "%;background:" + (b >= fi.target ? "var(--ok)" : b >= fi.target - 4 ? "var(--wa)" : "var(--ba)") + '"></i>'; }).join("") + '</div><div class="tiny muted" style="margin-top:8px">Yashil — ' + fi.target + "+ ball. Ketma-ket 3 ta yashil — tayyorlik belgisi.</div></div>" : "";
  const tips = '<div class="card" style="margin-top:12px"><b>38+ uchun qoidalar</b><ul class="small" style="margin:8px 0 0;padding-left:18px;line-height:1.7"><li>Kod natijasini so\'ragan savolda kodni boshidan oxirigacha qatorma-qator o\'zingiz "bajaring" — o\'zgaruvchilar qiymatini qog\'ozga yozib boring.</li><li>Eng ko\'p xato: <code>range</code> oxiri kirmasligi, <code>//</code> va <code>%</code>, <code>sort()</code> → <code>None</code>, kesish chegaralari, <code>input()</code> → <code>str</code>.</li><li>Ishonchingiz komil bo\'lmagan savolni belgilab, oxirida qayting — vaqtni bir savolga sarflamang.</li><li>Har kuni kechqurun xatolaringizni qayta ishlang: ular takrorlansa, imtihonda ham takrorlanadi.</li></ul></div>';
  view.innerHTML = head + stats + acts + planH + '<h2 class="h2">14 mavzu bo\'yicha holat</h2><div class="list">' + rows + "</div>" + hist + tips;
  const full = () => startExam(sid, "YN", { n: fi.n, min: fi.min, ball: fi.ball, target: fi.target, tag: "full", title: "Python YN · to'liq simulyatsiya" });
  view.onclick = e => {
    if (e.target.closest("[data-full]")) return full();
    if (e.target.closest("[data-quick]")) return startExam(sid, "YN", { n: 20, min: 20, ball: fi.ball, target: fi.target, tag: "quick", title: "Python YN · tezkor test (20)" });
    if (e.target.closest("[data-weak]")) return startPractice(pickFor(sid, weak, 8), "Kuchsiz mavzular", "mashq");
    if (e.target.closest("[data-wrong]")) return startPractice(shuffle(wrong), "Xatolar ustida ishlash", "mashq");
    const d = e.target.closest("[data-day]"); if (d) { const pl = plan[+d.dataset.day]; return startPractice(pickFor(sid, pl.tps, 12), "Reja · " + dstr(pl.date), "mashq"); }
    const tp = e.target.closest("[data-tp]"); if (tp) { const t = +tp.dataset.tp; return startPractice(pickFor(sid, [t], 15), F.short + " · " + t + "-mavzu", "mashq"); }
  };
}


/* ================= NAZORATLAR MARKAZI ================= */
const rng = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const PREP = [
  { id: "esp-on1", sid: "esp", k: "ON-1", kind: "listen", t: "Ispan tili — 1-oraliq", sub: "Tinglab tushunish · DELE A1 formati" },
  { id: "esp-on2", sid: "esp", k: "ON-2", kind: "speak", t: "Ispan tili — 2-oraliq", sub: "Og'zaki nutq · DELE A1 formati" },
  { id: "menej-on2", sid: "menej", k: "ON-2", kind: "test", t: "Menejment — 2-oraliq", sub: "Test · 1–15-mavzular", topics: rng(1, 15), n: 30, min: 40 },
  { id: "imu-on2", sid: "imu", k: "ON-2", kind: "test", t: "IMU — 2-oraliq", sub: "Kompyuter testi · 9–15-mavzular", topics: rng(9, 15), n: 30, min: 40 },
  { id: "imu-jn", sid: "imu", k: "JN-4", kind: "test", t: "IMU — 2-joriy", sub: "Yozma ish · masala yechish", topics: rng(11, 15), n: 12, min: 60, written: true }
].filter(p => SM[p.sid]);
const PM = {}; PREP.forEach(p => PM[p.id] = p);
const DL = () => S.dele || (S.dele = { L: {}, me: {}, sp: {}, rate: 0.9 });
const prepTopics = p => (S.pt && S.pt[p.id] && S.pt[p.id].length ? S.pt[p.id] : p.topics);
const prepDate = p => { const o = S.dates[p.sid + ":" + p.k]; return o ? parseD(o) : null; };
const GRADE = v => v >= 0.86 ? "5 (a'lo)" : v >= 0.71 ? "4 (yaxshi)" : v >= 0.56 ? "3 (qoniqarli)" : "2";
const colv = v => v >= 0.86 ? "var(--ok)" : v >= 0.7 ? "var(--wa)" : "var(--ba)";
function prepReady(p) {
  if (p.kind === "test") return Math.round(avg(prepTopics(p).map(t => topicStat(p.sid, t - 1).ready)));
  const D = DL();
  if (p.kind === "listen") { const v = PX.dele ? PX.dele.listen.map(x => (D.L[x.id] || {}).best || 0) : []; const done = v.filter(x => x > 0); return done.length ? Math.round(avg(done) / 25 * 100 * Math.min(1, done.length / 3)) : 0; }
  const n = PX.dele ? PX.dele.speak.t2.filter(t => (D.sp[t.id] || 0) > 0).length : 0;
  return Math.round(((D.me && D.me.name ? 1 : 0) * 20) + n / 10 * 80);
}
const daysPill = d => { if (!d) return '<span class="pill mu">sana kiritilmagan</span>'; const n = daysTo(d); return '<span class="pill ' + (n < 0 ? "mu" : n <= 2 ? "ba" : n <= 6 ? "wa" : "mu") + '">' + (n < 0 ? "o'tdi" : n === 0 ? "bugun" : n + " kun qoldi") + "</span>"; };
const dateInp = p => { const d = prepDate(p); return '<label class="small muted row" style="gap:8px">Sana <input type="date" class="txt" style="padding:6px 10px;width:auto" data-date="' + p.id + '" value="' + (d ? iso(d) : "") + '"></label>'; };
function onDate(e, rerender) { const i = e.target.closest("[data-date]"); if (!i) return; const p = PM[i.dataset.date]; if (i.value) S.dates[p.sid + ":" + p.k] = i.value; else delete S.dates[p.sid + ":" + p.k]; save(); rerender(); }
const sortedPrep = () => PREP.slice().sort((a, b) => { const x = prepDate(a), y = prepDate(b); const fx = x && daysTo(x) >= 0 ? +x : 9e15, fy = y && daysTo(y) >= 0 ? +y : 9e15; return fx - fy; });

function vHub() {
  const cards = sortedPrep().map(p => { const d = prepDate(p), r = prepReady(p);
    return '<div class="card"><div class="row" style="justify-content:space-between;gap:10px;flex-wrap:wrap"><span class="small muted">' + esc(p.sub) + "</span>" + daysPill(d) + '</div><h3 style="margin:8px 0 12px;font-size:20px">' + esc(p.t) + '</h3><div class="row" style="justify-content:space-between;gap:12px;flex-wrap:wrap">' + dateInp(p) + '<span class="small"><b class="num">' + r + '%</b> <span class="muted">tayyor</span></span></div><div class="meter"><i style="width:' + r + '%"></i></div><a class="btn" style="margin-top:14px;width:100%;justify-content:center" href="#prep-' + p.id + '">Tayyorlanish →</a></div>'; }).join("");
  view.innerHTML = '<div class="top"><div><div class="eyebrow">Qolgan nazoratlar</div><h1 class="h1">Nazoratlar markazi</h1><p class="lead">Har bir nazorat uchun alohida tayyorgarlik: reja, simulyatsiya, kuchsiz joylar. Sanani kiritsangiz, kunlik reja shu sanaga moslashadi.</p></div></div>' +
    '<div class="grid g2">' + cards + "</div>" +
    (FIN ? '<div class="card" style="margin-top:16px"><div class="row" style="justify-content:space-between;gap:12px;flex-wrap:wrap"><div><b>Yakunlangan</b><div class="small muted">Python yakuniy nazorati — simulyatsiyalar va natijalar arxivi</div></div><a class="btn gh sm" href="#yakuniy">Ochish</a></div></div>' : "");
  view.onchange = e => onDate(e, vHub);
  view.onclick = null;
}
function prepHead(p, extra) {
  const d = prepDate(p);
  return '<div class="top"><div><div class="eyebrow"><a href="#nazorat" style="color:inherit">Nazoratlar</a> · ' + esc(p.sub) + '</div><h1 class="h1">' + esc(p.t) + "</h1>" + (extra || "") + '</div></div><div class="row" style="gap:12px;flex-wrap:wrap;margin:-4px 0 16px">' + dateInp(p) + daysPill(d) + "</div>";
}
function vPrep(id) {
  const p = PM[id]; if (!p) return vHub();
  if (p.kind === "listen") return vListen(p);
  if (p.kind === "speak") return vSpeak(p);
  return vPrepTest(p);
}

/* ---------- test turidagi nazorat ---------- */
function prepPlan(p, tps) {
  const d = prepDate(p); const k = d ? daysTo(d) : 7; if (k <= 0) return [];
  const days = [], learn = Math.max(1, k - 1), N = tps.length;
  for (let i = 0; i < k; i++) {
    const date = new Date(+today() + i * DAY);
    if (k > 1 && i === k - 1) { days.push({ date, last: true, tps: [], mock: true }); continue; }
    const a = Math.floor(i * N / learn), b = Math.floor((i + 1) * N / learn);
    days.push({ date, tps: k === 1 ? [] : tps.slice(a, Math.max(b, a + 1)), mock: k === 1 || i % 2 === 1 });
  }
  return days;
}
function vPrepTest(p) {
  const sid = p.sid, s = SM[sid], tps = prepTopics(p), target = 0.86;
  const sts = {}; tps.forEach(t => sts[t] = topicStat(sid, t - 1));
  const L = tps.map(t => sts[t]);
  const pT = L.map(x => x.tried >= 3 ? x.acc : null), known = pT.filter(x => x !== null);
  const pEst = known.length ? avg(pT.map(x => x === null ? Math.min(0.5, avg(known)) : x)) : null;
  const need = Math.ceil(target * p.n);
  const prob = pEst === null ? null : Math.round(binomTail(p.n, need, Math.min(0.999, pEst)) * 100);
  const mocks = S.ex.filter(e => e.tag === p.id), lastM = mocks[mocks.length - 1];
  const wrong = wrongItems().filter(it => it.s === sid && tps.includes(it.ti + 1));
  const weak = tps.slice().sort((a, b) => (sts[a].tried ? sts[a].acc : -1) - (sts[b].tried ? sts[b].acc : -1) || sts[a].cov - sts[b].cov).slice(0, 3);
  const plan = prepPlan(p, tps);
  const per = p.written ? 6 : 12;
  const pickP = (t, n) => { const its = pickFor(sid, t, n * 3); return (p.written ? its.sort((a, b) => (a.type === "num" ? 0 : 1) - (b.type === "num" ? 0 : 1)) : its).slice(0, n * t.length); };
  const chips = '<div class="row" style="gap:6px;flex-wrap:wrap;margin-top:10px">' + s.topics.map((t, i) => i + 1).map(t => '<button type="button" class="chip" data-tt="' + t + '" aria-pressed="' + tps.includes(t) + '" title="' + esc(s.topics[t - 1].t) + '">' + t + "</button>").join("") + "</div>";
  const head = prepHead(p, '<p class="lead">' + (p.written ? "Yozma ish: masalalarni qog'ozda to'liq yechib, javobni kiriting — mashqda hisob masalalari oldinga chiqadi." : p.n + " savollik simulyatsiya, " + p.min + " daqiqa.") + " A'lo (5) uchun kamida " + Math.round(target * 100) + "% to'g'ri javob kerak.</p>");
  const stats = '<div class="grid g3 stats">' +
    '<div class="card hero"><div class="lab">Tayyorlik</div><div class="big" style="margin:8px 0 6px">' + prepReady(p) + '<span class="unit">%</span></div><div class="lab">' + tps.length + " ta mavzu · " + L.reduce((a, x) => a + x.tried, 0) + "/" + L.reduce((a, x) => a + x.total, 0) + " savol ishlangan</div></div>" +
    '<div class="card"><div class="muted small">Prognoz natija</div><div class="big num" style="margin:8px 0 0;color:var(--br)">' + (pEst === null ? "—" : Math.round(pEst * 100) + '<span class="unit" style="color:var(--mut)">%</span>') + '</div><div class="meter"><i style="width:' + (pEst === null ? 0 : pEst * 100) + "%;background:" + (pEst === null ? "var(--br)" : colv(pEst)) + '"></i></div><div class="tiny muted" style="margin-top:8px">' + (pEst === null ? "Prognoz uchun har mavzudan kamida 3 tadan savol ishlang." : "Taxminiy baho: <b>" + GRADE(pEst) + "</b>") + "</div></div>" +
    '<div class="card"><div class="muted small">A\'lo olish ehtimoli</div><div class="big num" style="margin:8px 0 0">' + (prob === null ? "—" : prob + '<span class="unit" style="color:var(--mut)">%</span>') + '</div><div class="tiny muted" style="margin-top:8px">' + (lastM ? "Oxirgi simulyatsiya: <b>" + lastM.pct + "%</b> (" + lastM.sc + "/" + lastM.n + ")" : "Hali simulyatsiya topshirilmagan.") + "</div></div></div>";
  const acts = '<div class="grid g2" style="margin-top:12px">' +
    '<button type="button" class="task now" data-full><span class="n">' + p.n + '</span><span class="tx"><b>Nazorat simulyatsiyasi</b><span class="muted small">' + p.n + " savol · " + p.min + ' daqiqa · tanlangan mavzulardan</span></span><span class="go">Boshlash →</span></button>' +
    '<button type="button" class="task" data-quick><span class="n">15</span><span class="tx"><b>Tezkor aralash mashq</b><span class="muted small">Izohlar bilan, darhol natija</span></span><span class="go">Boshlash →</span></button>' +
    '<button type="button" class="task" data-weak><span class="n">!</span><span class="tx"><b>Kuchsiz mavzular</b><span class="muted small">' + weak.map(t => t + ". " + esc(s.topics[t - 1].t)).join(" · ") + '</span></span><span class="go">Mashq →</span></button>' +
    '<button type="button" class="task" data-wrong' + (wrong.length ? "" : " disabled") + '><span class="n">' + wrong.length + '</span><span class="tx"><b>Xatolarim</b><span class="muted small">' + (wrong.length ? "Shu nazorat mavzularidagi xatolar" : "Hozircha xato yo'q") + "</span></span>" + (wrong.length ? '<span class="go">Qayta ishlash →</span>' : "") + "</button></div>";
  const dayDone = d => d.tps.length && d.tps.every(t => sts[t].tried >= Math.min(per, sts[t].total) && sts[t].acc >= 0.85);
  const planH = plan.length ? '<h2 class="h2">' + plan.length + " kunlik reja" + (prepDate(p) ? "" : ' <span class="small muted" style="font-weight:500">(sana kiritilmagani uchun 7 kunga)</span>') + '</h2><div class="list">' + plan.map((d, j) => { const isT = j === 0, done = dayDone(d);
    const what = d.last ? "Kuchsiz mavzular, xatolar va yakuniy simulyatsiya" : d.tps.length ? d.tps.map(t => t + ". " + s.topics[t - 1].t).join(" · ") : "Simulyatsiya va xatolar ustida ishlash";
    const prog = d.tps.length ? Math.round(avg(d.tps.map(t => Math.min(1, sts[t].tried / Math.max(1, Math.min(per, sts[t].total))))) * 100) : null;
    return '<div class="li"' + (isT ? ' style="border-color:var(--br)"' : "") + '><div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:10px"><div style="min-width:0;flex:1"><div class="small muted">' + (isT ? '<b style="color:var(--br)">Bugun</b> · ' : "") + WD[d.date.getDay()] + ", " + dstr(d.date) + (done ? ' · <span style="color:var(--okt)">✓ bajarildi</span>' : "") + '</div><div style="font-weight:600;margin:4px 0">' + esc(what) + "</div>" + (prog !== null ? '<div class="meter" style="max-width:320px"><i style="width:' + prog + '%"></i></div>' : "") + '</div><div class="row" style="gap:6px">' + (d.tps.length ? '<button type="button" class="btn sm' + (isT ? "" : " gh") + '" data-day="' + j + '">Mashq · ' + d.tps.length * per + "</button>" : "") + (d.last ? '<button type="button" class="btn sm gh" data-weak>Kuchsizlar</button>' : "") + (d.mock ? '<button type="button" class="btn sm' + (d.tps.length ? " gh" : "") + '" data-full>Simulyatsiya</button>' : "") + "</div></div></div>"; }).join("") + "</div>" : "";
  const rows = tps.map(t => { const st = sts[t], a = st.tried ? Math.round(st.acc * 100) : null;
    return '<div class="li"><div class="row" style="justify-content:space-between;gap:12px;flex-wrap:wrap"><div style="min-width:0;flex:1"><div style="font-weight:600">' + t + ". " + esc(s.topics[t - 1].t) + '</div><div class="small muted">' + st.tried + "/" + st.total + " ishlangan" + (a !== null ? ' · aniqlik <b style="color:' + colv(st.acc) + '">' + a + "%</b>" : "") + '</div><div class="meter" style="max-width:320px"><i style="width:' + Math.round(st.cov * 100) + "%;background:" + (a === null ? "var(--br)" : colv(st.acc)) + '"></i></div></div><div class="row" style="gap:6px"><a class="btn sm gh" href="#mavzu-' + sid + "-" + t + '">Nazariya</a><button type="button" class="btn sm" data-tp="' + t + '">Mashq</button></div></div></div>'; }).join("");
  const hist = mocks.length ? '<div class="card" style="margin-top:12px"><b>Simulyatsiyalar tarixi</b><div class="spark" style="margin-top:14px;height:70px">' + mocks.slice(-12).map(m => '<i title="' + m.pct + '%" style="height:' + Math.max(6, m.pct) + "%;background:" + colv(m.pct / 100) + '"></i>').join("") + '</div><div class="tiny muted" style="margin-top:8px">Yashil — 86%+ (a\'lo). Ketma-ket 3 ta yashil — tayyorlik belgisi.</div></div>' : "";
  view.innerHTML = head + stats + acts + planH + '<h2 class="h2">Mavzular</h2><div class="small muted">Nazoratga kiradigan mavzularni belgilang (o\'qituvchi boshqacha aytgan bo\'lsa):</div>' + chips + '<div class="list" style="margin-top:12px">' + rows + "</div>" + hist;
  const exam = () => startExam(sid, p.k, { topics: tps, n: p.n, min: p.min, tag: p.id, back: "prep-" + p.id, title: p.t + " · simulyatsiya" });
  view.onchange = e => onDate(e, () => vPrepTest(p));
  view.onclick = e => {
    const tt = e.target.closest("[data-tt]"); if (tt) { const t = +tt.dataset.tt; S.pt = S.pt || {}; let cur = prepTopics(p).slice(); cur = cur.includes(t) ? cur.filter(x => x !== t) : cur.concat(t).sort((a, b) => a - b); if (!cur.length) return toast("Kamida bitta mavzu qolishi kerak"); S.pt[p.id] = cur; save(); return vPrepTest(p); }
    if (e.target.closest("[data-full]")) return exam();
    if (e.target.closest("[data-quick]")) return startPractice(shuffle(pickFor(sid, tps, 3)).slice(0, 15), p.t + " · tezkor mashq", "mashq");
    if (e.target.closest("[data-weak]")) return startPractice(pickP(weak, 8), "Kuchsiz mavzular", "mashq");
    if (e.target.closest("[data-wrong]")) return startPractice(shuffle(wrong), "Xatolar ustida ishlash", "mashq");
    const d = e.target.closest("[data-day]"); if (d) { const pl = plan[+d.dataset.day]; return startPractice(pickP(pl.tps, per), "Reja · " + dstr(pl.date), "mashq"); }
    const tp = e.target.closest("[data-tp]"); if (tp) { const t = +tp.dataset.tp; return startPractice(pickP([t], 15), s.short + " · " + t + "-mavzu", "mashq"); }
  };
}

/* ---------- ovoz (TTS) ---------- */
const TTS = {
  ok: typeof window !== "undefined" && "speechSynthesis" in window, vs: [],
  load() { if (!this.ok) return; const f = () => { this.vs = speechSynthesis.getVoices().filter(v => /^es/i.test(v.lang)); }; f(); speechSynthesis.onvoiceschanged = f; },
  voices() { const sc = v => (/es[-_]ES/i.test(v.lang) ? 0 : 1) + (v.localService ? 0 : 0.2); return this.vs.slice().sort((a, b) => sc(a) - sc(b)); },
  play(lines, done) {
    if (!this.ok) { toast("Bu brauzer ovoz chiqarishni qo'llamaydi"); return done && done(); }
    speechSynthesis.cancel(); const vs = this.voices(), spk = []; let i = 0; const id = this.id = (this.id || 0) + 1;
    const nxt = () => {
      if (id !== this.id) return; if (i >= lines.length) { this.busy = false; return done && done(); }
      const [who, txt] = lines[i++]; let si = spk.indexOf(who); if (si < 0) { spk.push(who); si = spk.length - 1; }
      const u = new SpeechSynthesisUtterance(txt); u.lang = "es-ES"; const v = vs.length ? vs[si % vs.length] : null; if (v) u.voice = v;
      u.rate = DL().rate || 0.9; u.pitch = vs.length > 1 && si < vs.length ? 1 : (si % 2 ? 0.78 : 1.12);
      u.onend = () => setTimeout(nxt, 500); u.onerror = () => setTimeout(nxt, 150); speechSynthesis.speak(u);
    };
    this.busy = true; nxt();
  },
  stop() { this.id = (this.id || 0) + 1; this.busy = false; if (this.ok) speechSynthesis.cancel(); }
};
TTS.load();
const voiceNote = () => !TTS.ok ? '<div class="fb ba"><b>Brauzer ovozni qo\'llamaydi</b>Chrome yoki Safari\'ning yangi versiyasida oching.</div>' : TTS.vs.length ? "" : '<div class="fb wa"><b>Ispan ovozi topilmadi</b>Ovoz baribir urinib ko\'riladi. Sifatli ovoz uchun: telefon sozlamalari → "Matnni nutqqa aylantirish" (Text-to-speech) → ispan tilini yuklab oling. Kompyuterda Chrome brauzeri tavsiya etiladi.</div>';
const rateChips = () => '<div class="row" style="gap:6px;align-items:center;flex-wrap:wrap"><span class="small muted">Tezlik:</span>' + [[0.75, "Sekin"], [0.9, "O'rtacha"], [1, "Imtihon"]].map(([r, n]) => '<button type="button" class="chip" data-rate="' + r + '" aria-pressed="' + ((DL().rate || 0.9) === r) + '">' + n + "</button>").join("") + "</div>";

/* ---------- DELE A1: tinglash ---------- */
let LS = null;
const LTASK = [
  { n: "Tarea 1", es: "Va a escuchar cinco diálogos breves. Oirá cada diálogo dos veces. Seleccione la opción correcta (A, B o C).", uz: "5 ta qisqa dialog. Har birida savolga mos variantni tanlang." },
  { n: "Tarea 2", es: "Va a escuchar cinco mensajes o avisos. Oirá cada mensaje dos veces. Relacione cada mensaje con una opción (A–H). Hay tres opciones que no debe seleccionar.", uz: "5 ta e'lon yoki xabar. Har birini 8 ta variantdan biriga moslang — 3 tasi ortiqcha." },
  { n: "Tarea 3", es: "Va a escuchar a una persona que habla de su vida. Oirá el texto dos veces. Relacione el principio de cada frase con su final (a–k). Hay tres finales que no debe seleccionar.", uz: "Bir kishining monologi. Gap boshlanishini to'g'ri davomi bilan ulang — 3 ta davom ortiqcha." },
  { n: "Tarea 4", es: "Va a escuchar una conversación. Oirá la conversación dos veces. Complete las frases con la palabra correcta (A–J). Hay tres palabras que no debe seleccionar.", uz: "Dialog. Gaplardagi bo'sh joyni to'g'ri so'z bilan to'ldiring — 3 ta so'z ortiqcha." }
];
function startListen(p, vid, mode, only) {
  const v = PX.dele.listen.find(x => x.id === vid); if (!v) return;
  const tasks = only ? [only] : [1, 2, 3, 4];
  LS = { p, v, mode, tasks, ti: 0, plays: {}, checked: {}, a: { 1: [], 2: [], 3: [], 4: [] },
    o1: v.t1.map(() => shuffle([0, 1, 2])),
    o2: shuffle(v.t2.m.map(m => m[1]).concat(v.t2.x)),
    o3: shuffle(v.t3.s.map(x => x[1]).concat(v.t3.x)),
    o4: shuffle(v.t4.g.map(g => g[1]).concat(v.t4.x)),
    end: mode === "exam" ? Date.now() + 25 * 60000 : 0, done: false };
  go("tinglash");
}
const lAudio = (k, lines) => { const max = LS.mode === "exam" ? 2 : 99, used = LS.plays[k] || 0;
  return '<button type="button" class="btn sm' + (used ? " gh" : "") + '" data-play="' + k + '"' + (used >= max ? " disabled" : "") + ">" + ic("play") + (used >= max ? "Tinglandi" : "Tinglash") + "</button>" + (LS.mode === "exam" ? ' <span class="tiny muted">' + Math.max(0, max - used) + "/2 qoldi</span>" : ""); };
const lLines = k => { const v = LS.v, [t, i] = k.split(":").map(Number);
  if (t === 1) return v.t1[i][0]; if (t === 2) return [["X", v.t2.m[i][0]]]; if (t === 3) return [[v.t3.who, v.t3.s.map(x => x[0] + " " + x[1]).join(" ")]]; return v.t4.d; };
function lScore(t) { const v = LS.v, a = LS.a[t];
  if (t === 1) return v.t1.map((x, i) => a[i] === 0); if (t === 2) return v.t2.m.map((m, i) => LS.o2[a[i]] === m[1]);
  if (t === 3) return v.t3.s.map((s, i) => LS.o3[a[i]] === s[1]); return v.t4.g.map((g, i) => LS.o4[a[i]] === g[1]); }
const sel = (t, i, opts, letters, cur, dis) => '<select class="txt" style="width:auto;min-width:86px;padding:8px 10px" data-sel="' + t + ":" + i + '"' + (dis ? " disabled" : "") + '><option value="">—</option>' + opts.map((o, j) => '<option value="' + j + '"' + (cur === j ? " selected" : "") + ">" + letters[j] + "</option>").join("") + "</select>";
const LET2 = "ABCDEFGH", LET3 = "abcdefghijk", LET4 = "ABCDEFGHIJ";
function vListenRun() {
  const v = LS.v, t = LS.tasks[LS.ti], T = LTASK[t - 1], chk = LS.checked[t] || LS.done, res = chk ? lScore(t) : null, a = LS.a[t];
  const mark = (i) => chk ? (res[i] ? '<span class="pill ok">✓</span>' : '<span class="pill ba">✗</span>') : "";
  let body = "";
  if (t === 1) body = v.t1.map((x, i) => '<div class="li"><div class="row" style="justify-content:space-between;gap:10px;flex-wrap:wrap"><b>' + (i + 1) + ". " + esc(x[1]) + "</b><span>" + lAudio("1:" + i) + " " + mark(i) + '</span></div><div class="opts" style="margin-top:10px">' + LS.o1[i].map((oi, k) => { let c = a[i] === oi ? "sel" : ""; if (chk) c = oi === 0 ? "ok" : a[i] === oi ? "ba" : ""; return '<button type="button" class="opt ' + c + '" data-o1="' + i + ":" + oi + '"' + (chk ? " disabled" : "") + '><span class="k">' + "ABC"[k] + "</span><span>" + esc(x[2][oi]) + "</span></button>"; }).join("") + "</div>" + (chk ? '<details style="margin-top:8px"><summary class="small" style="cursor:pointer;color:var(--br)">Matn va izoh</summary><div class="small" style="margin-top:6px">' + x[0].map(d => "<b>" + esc(d[0]) + ":</b> " + esc(d[1])).join("<br>") + (x[3] ? '<div class="muted" style="margin-top:4px">' + esc(x[3]) + "</div>" : "") + "</div></details>" : "") + "</div>").join("");
  if (t === 2) body = '<div class="card" style="padding:14px 16px"><div class="small muted" style="margin-bottom:6px">Variantlar</div>' + LS.o2.map((o, j) => '<div class="small"><b>' + LET2[j] + ".</b> " + esc(o) + "</div>").join("") + "</div>" + v.t2.m.map((m, i) => '<div class="li"><div class="row" style="justify-content:space-between;gap:10px;flex-wrap:wrap"><b>Mensaje ' + (i + 1) + '</b><span class="row" style="gap:8px">' + lAudio("2:" + i) + sel(2, i, LS.o2, LET2, a[i], chk) + mark(i) + "</span></div>" + (chk ? '<div class="small" style="margin-top:8px">«' + esc(m[0]) + "»<br><span class=\"muted\">To'g'ri javob: <b>" + LET2[LS.o2.indexOf(m[1])] + ". " + esc(m[1]) + "</b></span></div>" : "") + "</div>").join("");
  if (t === 3) body = '<div class="li"><div class="row" style="justify-content:space-between;gap:10px;flex-wrap:wrap"><b>' + esc(v.t3.intro) + "</b>" + lAudio("3:0") + '</div></div><div class="card" style="padding:14px 16px;margin-top:10px"><div class="small muted" style="margin-bottom:6px">Davomlar</div>' + LS.o3.map((o, j) => '<div class="small"><b>' + LET3[j] + ")</b> " + esc(o) + "</div>").join("") + "</div>" + v.t3.s.map((x, i) => '<div class="li row" style="justify-content:space-between;gap:10px;flex-wrap:wrap"><span><b>' + (i + 1) + ".</b> " + esc(x[0]) + " …</span><span class=\"row\" style=\"gap:8px\">" + sel(3, i, LS.o3, LET3, a[i], chk) + mark(i) + "</span>" + (chk && !res[i] ? '<div class="small muted" style="width:100%">To\'g\'ri: ' + LET3[LS.o3.indexOf(x[1])] + ") " + esc(x[1]) + "</div>" : "") + "</div>").join("") + (chk ? '<details class="small" style="margin-top:10px"><summary style="cursor:pointer;color:var(--br)">To\'liq matn</summary><p>' + esc(v.t3.s.map(x => x[0] + " " + x[1]).join(" ")) + "</p></details>" : "");
  if (t === 4) body = '<div class="li"><div class="row" style="justify-content:space-between;gap:10px;flex-wrap:wrap"><b>' + esc(v.t4.intro) + "</b>" + lAudio("4:0") + '</div></div><div class="card" style="padding:14px 16px;margin-top:10px"><div class="small muted" style="margin-bottom:6px">So\'zlar</div><div class="row" style="gap:6px 16px;flex-wrap:wrap">' + LS.o4.map((o, j) => '<span class="small"><b>' + LET4[j] + ".</b> " + esc(o) + "</span>").join("") + "</div></div>" + v.t4.g.map((g, i) => '<div class="li row" style="justify-content:space-between;gap:10px;flex-wrap:wrap"><span><b>' + (i + 1) + ".</b> " + esc(g[0]).replace("___", "<b style=\"color:var(--br)\">____</b>") + '</span><span class="row" style="gap:8px">' + sel(4, i, LS.o4, LET4, a[i], chk) + mark(i) + "</span>" + (chk && !res[i] ? '<div class="small muted" style="width:100%">To\'g\'ri: ' + esc(g[1]) + "</div>" : "") + "</div>").join("") + (chk ? '<details class="small" style="margin-top:10px"><summary style="cursor:pointer;color:var(--br)">Dialog matni</summary><p>' + v.t4.d.map(d => "<b>" + esc(d[0]) + ":</b> " + esc(d[1])).join("<br>") + "</p></details>" : "");
  const last = LS.ti === LS.tasks.length - 1, sc = chk ? res.filter(Boolean).length + "/" + res.length : "";
  view.innerHTML = '<div class="qhead"><button type="button" class="btn gh sm" data-lquit>✕</button><span class="small muted">' + esc(v.title) + " · " + (LS.mode === "exam" ? "imtihon rejimi" : "mashq") + '</span><div class="prog"><i style="width:' + ((LS.ti + (chk ? 1 : 0)) / LS.tasks.length * 100) + '%"></i></div>' + (LS.mode === "exam" && !LS.done ? '<span class="timer" id="ltm">25:00</span>' : "") + "</div>" +
    voiceNote() + '<article class="qcard"><div class="row" style="justify-content:space-between;gap:10px;flex-wrap:wrap"><span class="pill">' + T.n + "</span>" + (LS.mode !== "exam" ? rateChips() : "") + '</div><p style="margin:12px 0 2px;font-weight:600">' + esc(T.es) + '</p><p class="small muted" style="margin:0 0 12px">' + esc(T.uz) + "</p>" + body +
    (chk ? '<div class="fb ' + (res.filter(Boolean).length / res.length >= 0.8 ? "ok" : res.filter(Boolean).length / res.length >= 0.6 ? "wa" : "ba") + '" style="margin-top:12px"><b>' + T.n + ": " + sc + "</b>Matnni ochib, xato qilgan joyingizni yana bir bor tinglang.</div>" : "") +
    '<div class="acts">' + (LS.ti > 0 ? '<button type="button" class="btn gh" data-lprev>← Oldingi</button>' : "<span></span>") +
    (LS.mode === "exam" && !LS.done ? (last ? '<button type="button" class="btn" data-lfin>Yakunlash</button>' : '<button type="button" class="btn" data-lnext>Keyingi tarea →</button>') :
      !chk ? '<button type="button" class="btn" data-lchk>Tekshirish</button>' : last ? '<button type="button" class="btn" data-lres>Natija</button>' : '<button type="button" class="btn" data-lnext>Keyingi tarea →</button>') + "</div></article>";
  if (LS.mode === "exam" && !LS.done) { const tk = () => { const left = Math.max(0, Math.round((LS.end - Date.now()) / 1000)), el = $("#ltm"); if (el) el.textContent = clock(left); if (left <= 0) lFinish(); }; tk(); clearInterval(timerId); timerId = setInterval(tk, 1000); }
  view.onchange = e => { const s = e.target.closest("[data-sel]"); if (s) { const [tt, i] = s.dataset.sel.split(":").map(Number); LS.a[tt][i] = s.value === "" ? undefined : +s.value; } };
  view.onclick = e => {
    const r = e.target.closest("[data-rate]"); if (r) { DL().rate = +r.dataset.rate; save(); return vListenRun(); }
    const pl = e.target.closest("[data-play]"); if (pl) { const k = pl.dataset.play; LS.plays[k] = (LS.plays[k] || 0) + 1; pl.disabled = true; pl.innerHTML = ic("play") + "Eshitilmoqda…"; TTS.play(lLines(k), () => { if (location.hash === "#tinglash") vListenRun(); }); return; }
    const o = e.target.closest("[data-o1]"); if (o) { const [i, oi] = o.dataset.o1.split(":").map(Number); LS.a[1][i] = oi; return vListenRun(); }
    if (e.target.closest("[data-lchk]")) { LS.checked[t] = true; TTS.stop(); return vListenRun(); }
    if (e.target.closest("[data-lnext]")) { LS.ti++; TTS.stop(); vListenRun(); return window.scrollTo(0, 0); }
    if (e.target.closest("[data-lprev]")) { LS.ti--; TTS.stop(); vListenRun(); return window.scrollTo(0, 0); }
    if (e.target.closest("[data-lfin]")) { if (!LS.confirm) { LS.confirm = true; return toast("Yakunlash uchun yana bir marta bosing"); } return lFinish(); }
    if (e.target.closest("[data-lres]")) return lFinish();
    if (e.target.closest("[data-lquit]")) { TTS.stop(); clearInterval(timerId); LS = null; return go("prep-esp-on1"); }
  };
}
function lFinish() {
  TTS.stop(); clearInterval(timerId); LS.done = true;
  const per = LS.tasks.map(t => { const r = lScore(t); return { t, ok: r.filter(Boolean).length, n: r.length }; });
  const sc = per.reduce((a, x) => a + x.ok, 0), n = per.reduce((a, x) => a + x.n, 0);
  if (LS.tasks.length === 4) { const D = DL(), rec = D.L[LS.v.id] || (D.L[LS.v.id] = { best: 0, n: 0 }); rec.best = Math.max(rec.best, sc); rec.last = sc; rec.n++; rec.at = Date.now(); save(); }
  const pct = sc / n;
  view.innerHTML = '<div class="top"><div><div class="eyebrow">' + esc(LS.v.title) + '</div><h1 class="h1">Natija: ' + sc + " / " + n + '</h1><p class="lead">' + (LS.tasks.length === 4 ? "DELE A1'da tinglash 25 ball. Universitet oralig'i uchun maqsad — kamida 20/25 (80%)." : "Tarea bo'yicha mashq natijasi.") + "</p></div></div>" +
    '<div class="card"><div class="big num" style="color:' + colv(pct) + '">' + Math.round(pct * 100) + '<span class="unit" style="color:var(--mut)">%</span></div><div class="meter"><i style="width:' + pct * 100 + "%;background:" + colv(pct) + '"></i></div><div class="list" style="margin-top:14px">' + per.map(x => '<div class="li row" style="justify-content:space-between"><b>' + LTASK[x.t - 1].n + '</b><span class="num">' + x.ok + " / " + x.n + "</span></div>").join("") + "</div></div>" +
    '<div class="row" style="gap:8px;margin-top:16px;flex-wrap:wrap"><button type="button" class="btn" data-lrev>Javoblar va matnlarni ko\'rish</button><a class="btn gh" href="#prep-esp-on1">Tinglash bo\'limiga qaytish</a></div>';
  view.onclick = e => { if (e.target.closest("[data-lrev]")) { LS.mode = "prac"; LS.ti = 0; LS.tasks.forEach(t => LS.checked[t] = true); location.hash = "tinglash"; vListenRun(); } };
}
function vListen(p) {
  const D = DL(), V = PX.dele ? PX.dele.listen : [];
  const rows = V.map(v => { const r = D.L[v.id]; return '<div class="li"><div class="row" style="justify-content:space-between;gap:12px;flex-wrap:wrap"><div style="min-width:0;flex:1"><b>' + esc(v.title) + '</b><div class="small muted">' + (r ? "Eng yaxshi: <b style=\"color:" + colv(r.best / 25) + "\">" + r.best + "/25</b> · " + r.n + " marta" : "Hali ishlanmagan") + '</div></div><div class="row" style="gap:6px"><button type="button" class="btn sm gh" data-lv="' + v.id + '" data-m="prac">Mashq</button><button type="button" class="btn sm" data-lv="' + v.id + '" data-m="exam">Imtihon rejimi</button></div></div></div>'; }).join("");
  view.innerHTML = prepHead(p, '<p class="lead">Rasmiy DELE A1 tuzilishi: 4 ta tarea, 25 ta savol, ~25 daqiqa, har bir audio 2 marta eshitiladi. Audio qurilmangizning ispan ovozida o\'qiladi.</p>') + voiceNote() +
    '<div class="grid g3 stats"><div class="card hero"><div class="lab">Tayyorlik</div><div class="big" style="margin:8px 0 6px">' + prepReady(p) + '<span class="unit">%</span></div><div class="lab">' + V.filter(v => D.L[v.id]).length + "/" + V.length + ' variant ishlangan</div></div><div class="card"><div class="muted small">Ovoz tezligi</div><div style="margin-top:12px">' + rateChips() + '</div><div class="tiny muted" style="margin-top:10px">Avval "Sekin"da tushunib oling, keyin "Imtihon" tezligida mashq qiling.</div></div><div class="card"><div class="muted small">Ovozni sinash</div><button type="button" class="btn sm gh" style="margin-top:12px" data-test>' + ic("play") + 'Hola, ¿qué tal?</button><div class="tiny muted" style="margin-top:10px">Ovoz eshitilmasa, telefon ovozini va "jim" rejimini tekshiring.</div></div></div>' +
    '<h2 class="h2">Tarea bo\'yicha mashq</h2><div class="grid g2">' + LTASK.map((T, i) => '<button type="button" class="task" data-only="' + (i + 1) + '"><span class="n">' + (i + 1) + '</span><span class="tx"><b>' + T.n + '</b><span class="muted small">' + esc(T.uz) + '</span></span><span class="go">→</span></button>').join("") + "</div>" +
    '<h2 class="h2">To\'liq variantlar</h2><div class="list">' + rows + "</div>" +
    '<div class="card" style="margin-top:16px"><b>Tinglashda ball olish sirlari</b><ul class="small" style="margin:8px 0 0;padding-left:18px;line-height:1.7"><li>Audio boshlanishidan oldin savol va variantlarni o\'qib chiqing — nimani eshitishingiz kerakligini bilib oling.</li><li>Birinchi eshitishda javobni belgilang, ikkinchisida tekshiring.</li><li>Raqamlar, vaqt, kunlar va narxlarga e\'tibor bering: <i>doce/dos, quince/cincuenta, martes/miércoles</i>.</li><li>DELE\'da "tuzoq" bor: dialogda ikki variant ham tilga olinadi (\"No, hoy no puedo… ¿mañana?\"). Oxirgi qarorni tinglang.</li><li>Javobsiz savol qoldirmang — noto\'g\'ri javob uchun ball ayirilmaydi.</li></ul></div>';
  view.onchange = e => onDate(e, () => vListen(p));
  view.onclick = e => {
    const r = e.target.closest("[data-rate]"); if (r) { DL().rate = +r.dataset.rate; save(); return vListen(p); }
    if (e.target.closest("[data-test]")) return TTS.play([["A", "Hola, ¿qué tal? Me llamo Lucía y soy de Madrid."]]);
    const b = e.target.closest("[data-lv]"); if (b) return startListen(p, b.dataset.lv, b.dataset.m);
    const o = e.target.closest("[data-only]"); if (o) { const left = V.filter(v => !(D.L[v.id] && D.L[v.id].n)); const pickV = (left.length ? left : V)[Math.floor(Math.random() * (left.length || V.length))]; return startListen(p, pickV.id, "prac", +o.dataset.only); }
  };
}

/* ---------- DELE A1: gapirish ---------- */
const NUM_ES = (() => { const u = ["cero", "uno", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve", "diez", "once", "doce", "trece", "catorce", "quince", "dieciséis", "diecisiete", "dieciocho", "diecinueve", "veinte", "veintiuno", "veintidós", "veintitrés", "veinticuatro", "veinticinco", "veintiséis", "veintisiete", "veintiocho", "veintinueve"], d = { 3: "treinta", 4: "cuarenta", 5: "cincuenta", 6: "sesenta", 7: "setenta", 8: "ochenta", 9: "noventa" };
  return n => n < 30 ? u[n] : d[Math.floor(n / 10)] + (n % 10 ? " y " + u[n % 10] : ""); })();
const joinY = a => a.length < 2 ? (a[0] || "") : a.slice(0, -1).join(", ") + (/^(i|hi)/i.test(a[a.length - 1]) ? " e " : " y ") + a[a.length - 1];
const LANGS = [["o'zbek", "uzbeko"], ["rus", "ruso"], ["ingliz", "inglés"], ["ispan", "español"], ["turk", "turco"], ["nemis", "alemán"], ["fransuz", "francés"], ["koreys", "coreano"], ["arab", "árabe"], ["xitoy", "chino"]];
const HOBBY = [["kitob o'qish", "leer"], ["sport", "hacer deporte"], ["futbol", "jugar al fútbol"], ["musiqa tinglash", "escuchar música"], ["sayohat", "viajar"], ["ovqat pishirish", "cocinar"], ["kino ko'rish", "ver películas"], ["rasm chizish", "dibujar"], ["shaxmat", "jugar al ajedrez"], ["suzish", "nadar"], ["do'stlar bilan uchrashish", "quedar con mis amigos"]];
const MAJOR = [["iqtisodiyot", "economía"], ["xalqaro munosabatlar", "relaciones internacionales"], ["huquq", "derecho"], ["xalqaro biznes", "negocios internacionales"], ["jurnalistika", "periodismo"], ["informatika", "informática"]];
function meText() {
  const m = DL().me || {}; if (!m.name) return "";
  const fem = m.g === "f", age = +m.age || 19, curso = ["primer", "segundo", "tercer", "cuarto"][(+m.year || 2) - 1];
  const langs = (m.langs || ["uzbeko", "ruso", "inglés"]).filter(x => x !== "español"), hob = m.hob && m.hob.length ? m.hob : ["leer", "escuchar música"];
  const sib = +m.sib || 0, fam = 3 + sib;
  return "¡Hola! Me llamo " + m.name + ". Tengo " + age + " años. Soy " + (fem ? "uzbeka" : "uzbeko") + ", de " + (m.city || "Taskent") + ". " +
    (m.live && m.live !== m.city ? "Ahora vivo en " + m.live + ". " : "Vivo allí con mi familia. ") +
    "Hablo " + joinY(langs) + ", y ahora estudio español. " +
    "Soy " + (fem ? "estudiante" : "estudiante") + ": estudio " + (m.major || "economía") + " en la universidad y estoy en " + curso + " curso. " +
    "En mi familia somos " + NUM_ES(fam) + ": mi padre, mi madre" + (sib ? ", " + (sib === 1 ? "mi hermano" : "mis " + NUM_ES(sib) + " hermanos") : "") + " y yo. " +
    "En mi tiempo libre me gusta " + joinY(hob) + ". " +
    "Mi comida favorita es el plov. Muchas gracias.";
}
let SP = null, REC = null;
function recStop() { if (!REC) return; try { REC.mr && REC.mr.state !== "inactive" && REC.mr.stop(); } catch (e) {} try { REC.sr && REC.sr.stop(); } catch (e) {} try { REC.stream && REC.stream.getTracks().forEach(t => t.stop()); } catch (e) {} clearInterval(REC.tid); REC.on = false; }
async function recStart(rerender) {
  recStop(); const R = REC = { on: true, t0: Date.now(), chunks: [], url: "", text: "", err: "" };
  try {
    const st = await navigator.mediaDevices.getUserMedia({ audio: true }); R.stream = st;
    if (REC !== R || !R.on) { st.getTracks().forEach(t => t.stop()); return; }
    const mr = new MediaRecorder(st); R.mr = mr; mr.ondataavailable = e => e.data.size && R.chunks.push(e.data);
    mr.onstop = () => { R.url = URL.createObjectURL(new Blob(R.chunks, { type: mr.mimeType || "audio/webm" })); if (REC === R) rerender(); }; mr.start();
  } catch (e) { R.err = "Mikrofonga ruxsat berilmadi — baribir ovoz chiqarib gapiring, taymer ishlaydi."; }
  if (REC !== R) return;
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (SR) { try { const sr = new SR(); sr.lang = "es-ES"; sr.continuous = true; sr.interimResults = true; let fin = ""; sr.onresult = e => { let tmp = ""; for (let i = e.resultIndex; i < e.results.length; i++) { if (e.results[i].isFinal) fin += e.results[i][0].transcript + " "; else tmp += e.results[i][0].transcript; } R.text = fin + tmp; const el = $("#rtx"); if (el && REC === R) el.textContent = R.text; }; sr.onend = () => { if (REC === R && R.on) try { sr.start(); } catch (e) {} }; sr.start(); R.sr = sr; } catch (e) {} }
  R.tid = setInterval(() => { const el = $("#rtm"); if (el && REC === R) el.textContent = clock(Math.round((Date.now() - R.t0) / 1000)); }, 500);
  rerender();
}
const recBox = (lo, hi) => {
  const on = REC && REC.on, sec = REC ? Math.round(((on ? Date.now() : (REC.t1 || Date.now())) - REC.t0) / 1000) : 0;
  const words = REC && REC.text ? REC.text.trim().split(/\s+/).length : 0;
  return '<div class="card" style="margin-top:12px;padding:16px"><div class="row" style="justify-content:space-between;gap:10px;flex-wrap:wrap"><div class="row" style="gap:10px"><span class="timer' + (on ? " low" : "") + '" id="rtm">' + clock(sec) + '</span><span class="small muted">Maqsad: ' + clock(lo) + "–" + clock(hi) + "</span></div>" + (on ? '<button type="button" class="btn" data-rstop>To\'xtatish</button>' : '<button type="button" class="btn" data-rstart>' + ic("mic") + (REC ? "Qayta yozish" : "Gapirishni boshlash") + "</button>") + "</div>" +
    (REC && REC.err ? '<div class="small" style="color:var(--wat);margin-top:8px">' + esc(REC.err) + "</div>" : "") +
    (REC && (REC.text || on) ? '<div class="small muted" style="margin-top:10px">Tanilgan nutq' + (words ? " · " + words + " so'z" : "") + ':</div><div class="small" id="rtx" style="margin-top:4px;min-height:20px">' + esc(REC.text || "") + "</div>" : "") +
    (REC && REC.url && !on ? '<audio controls src="' + REC.url + '" style="width:100%;margin-top:10px"></audio><div class="tiny muted" style="margin-top:6px">Yozuvni tinglab, xatolaringizni toping: fe\'l shakli, rod (el/la), talaffuz.</div>' : "") +
    (REC && !on && sec ? '<div class="fb ' + (sec >= lo && sec <= hi + 20 ? "ok" : sec < lo ? "wa" : "wa") + '" style="margin-top:10px"><b>' + clock(sec) + "</b>" + (sec < lo ? "Qisqa bo'ldi — yana 1–2 ta band qo'shing." : sec > hi + 20 ? "Uzoq bo'ldi — imtihonda to'xtatib qo'yishlari mumkin." : "Vaqt me'yorida.") + "</div>" : "") + "</div>";
};
const recClick = (e, rr) => { if (e.target.closest("[data-rstart]")) { recStart(rr); return true; } if (e.target.closest("[data-rstop]")) { if (REC) REC.t1 = Date.now(); recStop(); rr(); return true; } return false; };
function vSpeak(p) {
  const D = DL(), m = D.me || {}, sp = PX.dele.speak, txt = meText();
  const ck = (arr, val, name) => '<button type="button" class="chip" data-ck="' + name + '" data-v="' + esc(val) + '" aria-pressed="' + (arr || []).includes(val) + '">';
  const form = '<div class="grid g2" style="gap:12px">' +
    '<label class="field"><span class="small muted">Ism (lotincha)</span><input class="txt" data-me="name" value="' + esc(m.name || "") + '" placeholder="Og\'abek"></label>' +
    '<label class="field"><span class="small muted">Yosh</span><input class="txt" data-me="age" inputmode="numeric" value="' + esc(m.age || "") + '" placeholder="19"></label>' +
    '<label class="field"><span class="small muted">Qayerdansiz (shahar)</span><input class="txt" data-me="city" value="' + esc(m.city || "") + '" placeholder="Taskent / Samarcanda / Bujará"></label>' +
    '<label class="field"><span class="small muted">Hozir qayerda yashaysiz</span><input class="txt" data-me="live" value="' + esc(m.live || "") + '" placeholder="Taskent"></label>' +
    '<label class="field"><span class="small muted">Jins</span><select class="txt" data-me="g"><option value="m"' + (m.g !== "f" ? " selected" : "") + '>Erkak (uzbeko)</option><option value="f"' + (m.g === "f" ? " selected" : "") + '>Ayol (uzbeka)</option></select></label>' +
    '<label class="field"><span class="small muted">Yo\'nalish va kurs</span><span class="row" style="gap:6px"><select class="txt" data-me="major">' + MAJOR.map(([u, e]) => '<option value="' + e + '"' + ((m.major || "economía") === e ? " selected" : "") + ">" + u + "</option>").join("") + '</select><select class="txt" data-me="year" style="width:118px;flex:none">' + [1, 2, 3, 4].map(y => '<option value="' + y + '"' + ((+m.year || 2) === y ? " selected" : "") + ">" + y + "-kurs</option>").join("") + "</select></span></label>" +
    '<label class="field"><span class="small muted">Aka-uka, opa-singillar soni</span><select class="txt" data-me="sib">' + [0, 1, 2, 3, 4, 5].map(n => '<option value="' + n + '"' + ((+m.sib || 0) === n ? " selected" : "") + ">" + n + "</option>").join("") + "</select></label></div>" +
    '<div class="small muted" style="margin-top:12px">Tillar</div><div class="row" style="gap:6px;flex-wrap:wrap;margin-top:6px">' + LANGS.map(([u, e]) => ck(m.langs || ["uzbeko", "ruso", "inglés"], e, "langs") + esc(u) + "</button>").join("") + "</div>" +
    '<div class="small muted" style="margin-top:12px">Qiziqishlar (2–3 tasi yetarli)</div><div class="row" style="gap:6px;flex-wrap:wrap;margin-top:6px">' + HOBBY.map(([u, e]) => ck(m.hob || [], e, "hob") + esc(u) + "</button>").join("") + "</div>";
  const topics = sp.t2.map(t => { const n = D.sp[t.id] || 0; return '<button type="button" class="task" data-topic="' + t.id + '"><span class="n">' + (n ? "✓" : "·") + '</span><span class="tx"><b>' + esc(t.t) + '</b><span class="muted small">' + (n ? n + " marta mashq qilingan" : "Hali mashq qilinmagan") + '</span></span><span class="go">→</span></button>'; }).join("");
  view.innerHTML = prepHead(p, '<p class="lead">DELE A1 og\'zaki qismi: 10 daqiqa tayyorlanish + 10 daqiqa suhbat. 3 ta tarea: o\'zingiz haqingizda (1–2 daq), mavzu bo\'yicha monolog (2–3 daq) va imtihonchi bilan suhbat (3–4 daq), unda siz ham 2 ta savol berishingiz kerak.</p>') +
    '<div class="grid g3 stats"><div class="card hero"><div class="lab">Tayyorlik</div><div class="big" style="margin:8px 0 6px">' + prepReady(p) + '<span class="unit">%</span></div><div class="lab">' + sp.t2.filter(t => D.sp[t.id]).length + "/" + sp.t2.length + ' mavzu mashq qilingan</div></div>' +
    '<button type="button" class="card" data-sim style="text-align:left;cursor:pointer;border:1px solid var(--br)"><div class="muted small">To\'liq simulyatsiya</div><div style="font-weight:700;font-size:18px;margin:8px 0 6px">Tasodifiy mavzu · 3 tarea</div><div class="tiny muted">Tayyorlanish taymeri, imtihonchi savollari ovozli, nutqingiz yozib olinadi.</div></button>' +
    '<div class="card"><div class="muted small">Imtihonchi ovozi</div><div style="margin-top:12px">' + rateChips() + "</div></div></div>" + voiceNote() +
    '<h2 class="h2">Tarea 1 · O\'zingiz haqingizda</h2><div class="card">' + form + "</div>" +
    (txt ? '<div class="card" style="margin-top:12px"><div class="row" style="justify-content:space-between;gap:10px;flex-wrap:wrap"><b>Sizning taqdimotingiz</b><span class="row" style="gap:6px"><button type="button" class="btn sm gh" data-say>' + ic("play") + 'Eshitish</button><button type="button" class="btn sm" data-t1>' + ic("mic") + 'Mashq (1–2 daq)</button></span></div><p style="font-size:17px;line-height:1.65;margin:12px 0 0">' + esc(txt) + '</p><div class="tiny muted" style="margin-top:8px">Matnni yod olmang — bandlarni eslab qoling: ism → yosh → millat → yashash joyi → tillar → o\'qish → oila → qiziqishlar.</div></div>' : '<div class="empty" style="margin-top:12px">Ismingizni kiriting — taqdimot matni avtomatik tuziladi.</div>') +
    '<h2 class="h2">Tarea 2–3 · Mavzular</h2><div class="small muted" style="margin-bottom:10px">Imtihonda bitta mavzu beriladi. Har birida: lámina (5 ta band), namuna javob, lug\'at va imtihonchi savollari.</div><div class="grid g2">' + topics + "</div>" +
    '<h2 class="h2">Foydali iboralar</h2><div class="card"><div class="grid g2" style="gap:6px 20px">' + sp.phr.map(x => '<div class="small"><b>' + esc(x[0]) + '</b><br><span class="muted">' + esc(x[1]) + "</span></div>").join("") + "</div></div>";
  view.onchange = e => { onDate(e, () => vSpeak(p)); const f = e.target.closest("[data-me]"); if (f) { D.me = D.me || {}; D.me[f.dataset.me] = f.value.trim(); save(); vSpeak(p); } };
  view.onclick = e => {
    const r = e.target.closest("[data-rate]"); if (r) { DL().rate = +r.dataset.rate; save(); return vSpeak(p); }
    const c = e.target.closest("[data-ck]"); if (c) { D.me = D.me || {}; const k = c.dataset.ck, v = c.dataset.v; let a = (D.me[k] || (k === "langs" ? ["uzbeko", "ruso", "inglés"] : [])).slice(); a = a.includes(v) ? a.filter(x => x !== v) : a.concat(v); D.me[k] = a; save(); return vSpeak(p); }
    if (e.target.closest("[data-say]")) return TTS.play([["A", meText()]]);
    if (e.target.closest("[data-t1]")) { SP = { p, mode: "t1" }; REC = null; return go("gapirish"); }
    const t = e.target.closest("[data-topic]"); if (t) { SP = { p, mode: "topic", topic: sp.t2.find(x => x.id === t.dataset.topic), tab: "lam", qi: -1 }; REC = null; return go("gapirish"); }
    if (e.target.closest("[data-sim]")) { SP = { p, mode: "sim", topic: sp.t2[Math.floor(Math.random() * sp.t2.length)], step: 0, prepEnd: Date.now() + 600000, qi: -1 }; REC = null; return go("gapirish"); }
  };
}
function vSpeakRun() {
  const s = SP, sp = PX.dele.speak, tp = s.topic, rr = () => vSpeakRun();
  const top = '<div class="qhead"><button type="button" class="btn gh sm" data-squit>✕</button><span class="small" style="font-weight:700">' + (s.mode === "t1" ? "Tarea 1 · Presentación personal" : s.mode === "sim" ? "Simulyatsiya · " + esc(tp.t) : esc(tp.t)) + "</span></div>";
  const lam = '<div class="card" style="border:2px solid var(--br)"><div class="small muted">Lámina · Tarea 2</div><h3 style="margin:6px 0 10px;font-size:22px">' + esc(tp.t) + '</h3><div class="small" style="margin-bottom:8px">Hable sobre este tema durante 2–3 minutos. Elija tres o cuatro de estos aspectos:</div><ul style="margin:0;padding-left:20px;line-height:1.8">' + tp.a.map(x => "<li>" + esc(x) + "</li>").join("") + "</ul></div>";
  const conv = () => { const qs = tp.q; const i = s.qi; return '<div class="card"><div class="small muted">Tarea 3 · Imtihonchi bilan suhbat (3–4 daq)</div>' + (i < 0 ? '<p style="margin:10px 0">Imtihonchi mavzu bo\'yicha savollar beradi (ovozli). Har biriga 2–3 gap bilan javob bering. Oxirida siz ham <b>2 ta savol</b> berasiz.</p><button type="button" class="btn" data-q0>' + ic("play") + "Suhbatni boshlash</button>" : i < qs.length ? '<div style="font-size:20px;font-weight:600;margin:12px 0">' + esc(qs[i]) + '</div><div class="row" style="gap:6px"><button type="button" class="btn sm gh" data-qre>' + ic("play") + 'Qayta</button><button type="button" class="btn sm" data-qn>' + (i === qs.length - 1 ? "Endi men so'rayman →" : "Keyingi savol →") + '</button></div><div class="tiny muted" style="margin-top:8px">' + (i + 1) + "/" + qs.length + "</div>" : '<div style="font-weight:600;margin:12px 0">Endi imtihonchiga 2 ta savol bering. Masalan:</div><ul class="small" style="margin:0;padding-left:20px;line-height:1.8">' + sp.ask.slice(0, 4).map(x => "<li>" + esc(x) + "</li>").join("") + "</ul>") + "</div>"; };
  let body = "";
  if (s.mode === "t1") body = '<div class="card"><div class="small muted">Lámina · Tarea 1</div><div class="row" style="gap:6px;flex-wrap:wrap;margin-top:10px">' + sp.t1.items.map(x => '<span class="pill">' + esc(x) + "</span>").join("") + '</div><ul class="small" style="margin:12px 0 0;padding-left:18px;line-height:1.7">' + sp.t1.tips.map(x => "<li>" + esc(x) + "</li>").join("") + "</ul>" + (meText() ? '<details style="margin-top:10px"><summary class="small" style="cursor:pointer;color:var(--br)">Mening matnim (yordamchi)</summary><p class="small">' + esc(meText()) + "</p></details>" : "") + "</div>" + recBox(60, 120);
  else if (s.mode === "topic") {
    const tabs = [["lam", "Lámina"], ["mod", "Namuna javob"], ["voc", "Lug'at"], ["t3", "Suhbat (Tarea 3)"]];
    body = '<div class="row" style="gap:6px;flex-wrap:wrap;margin-bottom:12px">' + tabs.map(([k, n]) => '<button type="button" class="chip" data-tab="' + k + '" aria-pressed="' + (s.tab === k) + '">' + n + "</button>").join("") + "</div>" +
      (s.tab === "lam" ? lam + recBox(120, 180) : s.tab === "mod" ? '<div class="card"><div class="row" style="justify-content:space-between;gap:10px"><b>Namuna monolog (~2 daqiqa)</b><button type="button" class="btn sm gh" data-model>' + ic("play") + 'Eshitish</button></div><p style="font-size:17px;line-height:1.7;margin:12px 0 0">' + esc(tp.m) + '</p><div class="tiny muted" style="margin-top:8px">Namunani o\'zingizga moslang: ismlar, shahar, raqamlarni o\'zgartiring. Yod olishdan ko\'ra tuzilishini o\'rganing.</div></div>' :
      s.tab === "voc" ? '<div class="card"><div class="list">' + tp.v.map(x => '<div class="li row" style="justify-content:space-between;gap:12px;flex-wrap:wrap"><b>' + esc(x[0]) + '</b><span class="muted small">' + esc(x[1]) + "</span></div>").join("") + "</div></div>" : conv() + recBox(180, 240));
  } else {
    const steps = ["Tayyorlanish", "Tarea 1", "Tarea 2", "Tarea 3"];
    const head = '<div class="row" style="gap:6px;flex-wrap:wrap;margin-bottom:12px">' + steps.map((n, i) => '<span class="pill' + (i === s.step ? " ok" : i < s.step ? "" : " mu") + '">' + (i + 1) + ". " + n + "</span>").join("") + "</div>";
    if (s.step === 0) { const left = Math.max(0, Math.round((s.prepEnd - Date.now()) / 1000)); body = head + '<div class="card"><div class="row" style="justify-content:space-between;gap:10px;flex-wrap:wrap"><b>Tayyorlanish: 10 daqiqa</b><span class="timer" id="ptm">' + clock(left) + '</span></div><p class="small muted">Imtihonda bu vaqtda qog\'ozga qisqa reja (kalit so\'zlar) yozish mumkin, to\'liq matn emas.</p></div>' + lam + '<div class="acts"><span></span><button type="button" class="btn" data-snext>Tayyorman — boshlash →</button></div>'; }
    else if (s.step === 1) body = head + '<div class="card"><b>Tarea 1 — Preséntese</b><div class="row" style="gap:6px;flex-wrap:wrap;margin-top:10px">' + sp.t1.items.map(x => '<span class="pill">' + esc(x) + "</span>").join("") + "</div></div>" + recBox(60, 120) + '<div class="acts"><span></span><button type="button" class="btn" data-snext>Tarea 2 →</button></div>';
    else if (s.step === 2) body = head + lam + recBox(120, 180) + '<div class="acts"><span></span><button type="button" class="btn" data-snext>Tarea 3 →</button></div>';
    else body = head + conv() + recBox(180, 240) + '<div class="acts"><span></span><button type="button" class="btn" data-sdone>Yakunlash</button></div>';
  }
  view.innerHTML = top + voiceNote() + body;
  clearInterval(timerId);
  if (s.mode === "sim" && s.step === 0) timerId = setInterval(() => { const el = $("#ptm"), left = Math.max(0, Math.round((s.prepEnd - Date.now()) / 1000)); if (el) el.textContent = clock(left); if (!left) { clearInterval(timerId); toast("Tayyorlanish vaqti tugadi"); } }, 500);
  const askQ = () => TTS.play([["E", tp.q[s.qi]]]);
  view.onclick = e => {
    if (recClick(e, rr)) return;
    const tb = e.target.closest("[data-tab]"); if (tb) { recStop(); REC = null; s.tab = tb.dataset.tab; return rr(); }
    if (e.target.closest("[data-model]")) return TTS.play([["A", tp.m]]);
    if (e.target.closest("[data-q0]")) { s.qi = 0; rr(); if (!REC || !REC.on) recStart(rr); return askQ(); }
    if (e.target.closest("[data-qre]")) return askQ();
    if (e.target.closest("[data-qn]")) { s.qi++; rr(); if (s.qi < tp.q.length) askQ(); return; }
    if (e.target.closest("[data-snext]")) { recStop(); REC = null; s.step++; if (s.step === 3) s.qi = -1; rr(); return window.scrollTo(0, 0); }
    if (e.target.closest("[data-sdone]")) { recStop(); TTS.stop(); const D = DL(); D.sp[tp.id] = (D.sp[tp.id] || 0) + 1; save(); toast("Simulyatsiya yakunlandi"); SP = null; return go("prep-esp-on2"); }
    if (e.target.closest("[data-squit]")) { recStop(); TTS.stop(); if (s.mode === "topic" && (REC || s.qi >= 0)) { const D = DL(); D.sp[tp.id] = (D.sp[tp.id] || 0) + 1; save(); } REC = null; SP = null; return go("prep-esp-on2"); }
  };
}

/* ================= SUBJECTS ================= */
function vSubjects() {
  view.innerHTML = '<div class="top"><div><div class="eyebrow">' + visible().length + ' ta fan · sillabus asosida</div><h1 class="h1">Fanlar</h1></div></div><div class="grid g2">' +
    visible().map(s => { const r = subjReady(s.id), nx = upcoming().find(x => x.s.id === s.id); const nq = ITEMS.filter(x => x.s === s.id && x.type !== "oral").length;
      return '<a class="subj" href="#fan-' + s.id + '"><div class="row" style="justify-content:space-between"><span class="pill mu">' + esc(s.code) + '</span><span class="num" style="font-weight:800;color:var(--br)">' + r + '%</span></div><h3>' + esc(s.name) + '</h3><div class="muted small">' + s.topics.length + " mavzu · " + nq + " savol" + (nx ? " · keyingisi: " + esc(nx.c.k) + ", " + dstr(nx.d) : "") + '</div><div class="meter"><i style="width:' + r + '%"></i></div></a>'; }).join("") + "</div>" +
    (SUBJ.length > visible().length ? '<p class="muted small" style="margin-top:16px">Yashirilgan fanlar bor — Sozlamalardan qaytarish mumkin.</p>' : "");
  view.onclick = null;
}
function vSubject(id) {
  const s = SM[id], r = subjReady(id);
  const ctr = s.controls.map(c => { const d = ctrlDate(s, c), n = daysTo(d), tp = c.topics === "all" ? s.topics.map((x, i) => i + 1) : c.topics; const nxt = upcoming().find(x => x.s.id === id);
    return '<div class="cc ' + (n < 0 ? "past" : nxt && nxt.c.k === c.k ? "next" : "") + '"><b>' + esc(c.k) + ' <span class="muted tiny" style="font-weight:600">' + c.ball + ' ball</span></b><div class="muted tiny">' + dstr(d) + " · " + esc(c.form) + '</div><div class="tiny" style="margin-top:4px">' + (tp.length ? "Tayyorlik " + ctrlReady({ s, topics: tp }) + "%" : "&nbsp;") + "</div>" + (tp.length && n >= 0 ? '<button type="button" class="btn sm gh" style="margin-top:8px;width:100%" data-exam="' + esc(c.k) + '">Simulyatsiya</button>' : "") + "</div>"; }).join("");
  view.innerHTML = '<a href="#fanlar" class="small" style="color:var(--mut);text-decoration:none">← Fanlar</a><div class="top" style="margin-top:8px"><div><div class="eyebrow">' + esc(s.code) + " · " + esc(s.credits) + " · " + esc(s.teacher) + '</div><h1 class="h1">' + esc(s.name) + '</h1><p class="lead">' + esc(s.note) + '</p></div><div style="text-align:right"><div class="muted small">Tayyorlik</div><div class="big num" style="color:var(--br)">' + r + "%</div></div></div>" +
    '<h2 class="h2" style="margin-top:6px">Nazoratlar</h2><div class="ctrl">' + ctr + "</div>" +
    '<div class="row" style="justify-content:space-between;flex-wrap:wrap;margin:26px 0 12px"><h2 class="h2" style="margin:0">Mavzular</h2><div class="row" style="flex-wrap:wrap;gap:8px"><button type="button" class="btn sm" data-mix="20">Aralash mashq · 20</button>' + (ITEMS.some(x => x.s === id && x.type === "oral") ? '<button type="button" class="btn sm gh" data-oral>Og\'zaki savollar</button>' : "") + "</div></div>" +
    '<div class="grid g3">' + s.topics.map((t, i) => { const st = topicStat(id, i); return '<a class="topic" href="#mavzu-' + id + "-" + (i + 1) + '"><span class="num">' + (i + 1) + "-mavzu" + (st.read ? " · o'qilgan" : "") + "</span><b>" + esc(t.t) + '</b><span class="ft">' + lvHtml(st.lv) + "<span>" + (st.tried ? Math.round(st.acc * 100) + "% · " + st.tried + "/" + st.total : st.total + " savol") + "</span></span></a>"; }).join("") + "</div>" +
    '<p class="muted tiny" style="margin-top:16px">Sanalar sillabusdagi haftalar asosida taxminiy hisoblangan. Aniq sanani Kalendar bo\'limida kiritishingiz mumkin.</p>';
  view.onclick = e => {
    const ex = e.target.closest("[data-exam]"); if (ex) return startExam(id, ex.dataset.exam);
    const mx = e.target.closest("[data-mix]"); if (mx) return startPractice(mixPick(ITEMS.filter(x => x.s === id && x.type !== "oral"), 20), s.short + " · aralash", "mashq");
    if (e.target.closest("[data-oral]")) return startOral(shuffle(ITEMS.filter(x => x.s === id && x.type === "oral")).slice(0, 5), s.short + " · og'zaki");
  };
}
function mixPick(pool, n) {
  const now = Date.now();
  const score = it => { const st = S.q[it.id]; if (!st) return 2 + Math.random(); if (st.last === 0) return 3 + Math.random(); if (st.due <= now) return 2.5 + Math.random(); return Math.random(); };
  return pool.map(it => [score(it), it]).sort((a, b) => b[0] - a[0]).slice(0, n).map(x => x[1]);
}
function vTopic(id, ti) {
  const s = SM[id], t = s.topics[ti], st = topicStat(id, ti), or = tItems(id, ti, true);
  S.read[id + "-" + ti] = 1; save();
  view.innerHTML = '<a href="#fan-' + id + '" class="small" style="color:var(--mut);text-decoration:none">← ' + esc(s.name) + '</a><div class="top" style="margin-top:8px"><div><div class="eyebrow">' + (ti + 1) + "-mavzu · " + LVN[st.lv] + '</div><h1 class="h1">' + esc(t.t) + '</h1><p class="lead">' + esc(t.sub) + "</p></div></div>" +
    '<div class="grid" style="grid-template-columns:minmax(0,1fr) 260px;align-items:start" id="tg"><article class="card th">' + t.th + '</article><aside class="card" style="position:sticky;top:20px"><b>O\'zingizni tekshiring</b><p class="muted small" style="margin:6px 0 14px">O\'qigandan keyin darhol test — xotirani eng kuchli mustahkamlaydi.</p>' +
    '<button type="button" class="btn" style="width:100%" data-t>Mavzu testi · ' + st.total + " savol</button>" + (or.length ? '<button type="button" class="btn gh" style="width:100%;margin-top:8px" data-o>Og\'zaki savollar · ' + or.length + "</button>" : "") +
    '<div class="bars" style="margin-top:16px"><div class="bar"><div class="t"><span class="muted">O\'zlashtirish</span><b class="num">' + st.ready + '%</b></div><div class="m"><i style="width:' + st.ready + '%"></i></div></div></div>' +
    '<div class="row" style="justify-content:space-between;margin-top:16px">' + (ti > 0 ? '<a class="small" style="color:var(--br);font-weight:700" href="#mavzu-' + id + "-" + ti + '">← Oldingi</a>' : "<span></span>") + (ti < s.topics.length - 1 ? '<a class="small" style="color:var(--br);font-weight:700" href="#mavzu-' + id + "-" + (ti + 2) + '">Keyingi →</a>' : "") + "</div></aside></div>";
  if (innerWidth < 860) $("#tg").style.gridTemplateColumns = "minmax(0,1fr)";
  view.onclick = e => { if (e.target.closest("[data-t]")) startTopic(id, ti); if (e.target.closest("[data-o]")) startOral(or, s.short + " · " + (ti + 1) + "-mavzu"); };
}
const startTopic = (id, ti) => startPractice(shuffle(tItems(id, ti)), SM[id].short + " · " + (ti + 1) + "-mavzu", "mashq");

/* ================= PRACTICE ================= */
function startPractice(items, title, mode) {
  if (!items.length) return toast("Bu yerda hozircha savol yo'q");
  P = { title, mode, i: 0, items: items.map(it => ({ it, ord: it.type === "mc" ? shuffle([0, 1, 2, 3]) : null, pick: null, inp: "", tries: 0, hint: false, gone: [], conf: "sure", t0: 0, done: false, ok: false, err: "" })) };
  go("mashq");
}
function numEq(a, b) {
  const p = s => { s = String(s).trim().replace(/\s/g, "").replace(/−/g, "-").replace(",", "."); if (/^-?\d+(\.\d+)?\/-?\d+(\.\d+)?$/.test(s)) { const [x, y] = s.split("/").map(Number); return y ? x / y : NaN; } return s === "" ? NaN : Number(s); };
  const x = p(a), y = p(b); if (isNaN(x) || isNaN(y)) return false;
  return Math.abs(x - y) <= Math.max(0.01, Math.abs(y) * 0.005);
}
function vPractice() {
  const x = P.items[P.i], it = x.it, s = SM[it.s], n = P.items.length;
  if (!x.t0) x.t0 = Date.now();
  const cor = it.type === "mc" ? x.ord.indexOf(0) : -1;
  let body;
  if (it.type === "mc") body = '<div class="opts">' + x.ord.map((oi, k) => { let c = ""; if (x.done) { if (k === cor) c = "ok"; else if (k === x.pick && !x.ok) c = "ba"; } else if (x.gone.includes(k)) c = "gone"; else if (k === x.pick) c = "sel"; return '<button type="button" class="opt ' + c + '" data-k="' + k + '"' + (x.done || x.gone.includes(k) ? " disabled" : "") + '><span class="k">' + L[k] + "</span><span>" + fmt(it.opts[oi]) + "</span></button>"; }).join("") + "</div>";
  else body = '<label class="muted small" for="ans">Javobni kiriting (son, 0,25 yoki 1/4)</label><div style="margin-top:6px"><input id="ans" class="ans num" inputmode="decimal" autocomplete="off" value="' + esc(x.inp) + '"' + (x.done ? " disabled" : "") + "></div>" + (x.err ? '<div class="small" style="color:var(--ba);margin-top:6px">' + x.err + "</div>" : "");
  let fb = "";
  if (x.done) fb = '<div class="fb ' + (x.ok ? "ok" : "ba") + '"><b>' + (x.ok ? (x.tries > 1 || x.hint ? "To'g'ri — maslahat bilan" : "To'g'ri") : "Javob: " + (it.type === "mc" ? L[cor] : esc(it.ans))) + "</b>" + fmt(it.exp) + "</div>" + (x.ok ? "" : '<div class="tiny muted" style="margin-top:8px">Xatolar daftariga qo\'shildi — tez orada takrorlash navbatida qaytadi.</div>');
  else if (x.tries === 1) fb = '<div class="fb wa"><b>Hali emas — yana bir urinish bor</b>' + (it.type === "mc" ? "Bitta noto'g'ri variant olib tashlandi. " : "") + "Mavzu: " + esc(s.topics[it.ti].t) + ".</div>";
  const can = it.type === "mc" ? x.pick !== null : true;
  view.innerHTML = '<div class="qhead"><button type="button" class="btn gh sm" data-quit>✕</button><span class="small muted num">' + (P.i + 1) + " / " + n + '</span><div class="prog"><i style="width:' + ((P.i + (x.done ? 1 : 0)) / n * 100) + '%"></i></div><span class="small" style="font-weight:700">' + esc(P.title) + "</span></div>" +
    '<article class="qcard"><span class="pill">' + esc(s.short) + " · " + esc(s.topics[it.ti].t) + '</span><div class="qtext">' + fmt(it.text) + "</div>" + body + fb +
    (x.done ? "" : '<div class="conf">Ishonchingiz: <button type="button" class="chip" data-conf="guess" aria-pressed="' + (x.conf === "guess") + '">Taxmin</button><button type="button" class="chip" data-conf="sure" aria-pressed="' + (x.conf === "sure") + '">Ishonaman</button></div>') +
    '<div class="acts">' + (x.done ? "<span></span>" : '<button type="button" class="btn gh" data-hint' + (x.hint || x.tries ? " disabled" : "") + ">Maslahat</button>") +
    (x.done ? '<button type="button" class="btn" data-next>' + (P.i === n - 1 ? "Yakunlash" : "Keyingi savol →") + "</button>" : '<button type="button" class="btn" data-check' + (can ? "" : " disabled") + ">Tekshirish</button>") + "</div>" +
    '<div class="kbd">Klaviatura: 1–4 yoki A–D — tanlash · Enter — tekshirish/keyingi · H — maslahat</div></article>';
  const inp = $("#ans"); if (inp && !x.done) { inp.focus(); inp.oninput = () => { x.inp = inp.value; if (x.err) { x.err = ""; } }; }
  view.onclick = e => {
    const k = e.target.closest("[data-k]"); if (k && !x.done) { x.pick = +k.dataset.k; return vPractice(); }
    const c = e.target.closest("[data-conf]"); if (c) { x.conf = c.dataset.conf; return vPractice(); }
    if (e.target.closest("[data-hint]")) return hint();
    if (e.target.closest("[data-check]")) return check();
    if (e.target.closest("[data-next]")) return next();
    if (e.target.closest("[data-quit]")) { finishPractice(); }
  };
}
function hint() {
  const x = P.items[P.i]; if (x.done || x.hint) return; x.hint = true;
  if (x.it.type === "mc") { const cor = x.ord.indexOf(0); const cand = [0, 1, 2, 3].filter(k => k !== cor && !x.gone.includes(k)); x.gone.push(cand[Math.floor(Math.random() * cand.length)]); if (x.gone.includes(x.pick)) x.pick = null; }
  else toast("Maslahat: " + plain(SM[x.it.s].topics[x.it.ti].sub).slice(0, 80));
  vPractice();
}
function check() {
  const x = P.items[P.i], it = x.it; if (x.done) return;
  let ok;
  if (it.type === "mc") { if (x.pick === null) return; ok = x.ord[x.pick] === 0; }
  else { const v = ($("#ans") || {}).value || x.inp; if (!String(v).trim()) { x.err = "Avval javobni kiriting"; return vPractice(); } x.inp = v; ok = numEq(v, it.ans); }
  x.tries++;
  if (!ok && x.tries < 2) { if (it.type === "mc") { if (!x.gone.includes(x.pick)) x.gone.push(x.pick); x.pick = null; } return vPractice(); }
  x.done = true; x.ok = ok;
  const ms = Date.now() - x.t0; x.ms = ms;
  const g = !ok ? 1 : (x.tries > 1 || x.hint || x.conf === "guess") ? 2 : ms < 20000 ? 4 : 3;
  record(it, ok && x.tries === 1 && !x.hint, g, ms);
  if (P.mode === "takror") { const dk = iso(today()); (S.days[dk] || (S.days[dk] = { a: 0, r: 0 })).r = 1; save(); }
  vPractice();
}
function next() { if (P.i < P.items.length - 1) { P.i++; vPractice(); window.scrollTo(0, 0); } else finishPractice(); }
function finishPractice() {
  const done = P.items.filter(x => x.done); if (!done.length) { P = null; return go("bugun"); }
  LAST = { kind: "mashq", title: P.title, items: done.map(x => ({ it: x.it, ok: x.ok, conf: x.conf, ms: x.ms || 0, pickTxt: x.it.type === "mc" && x.pick !== null ? x.it.opts[x.ord[x.pick]] : x.inp, flag: false })), at: Date.now() };
  P = null; go("natija");
}
document.addEventListener("keydown", e => {
  if (e.target.matches("input,textarea,select") && e.key !== "Enter") return;
  if (location.hash === "#mashq" && P) {
    const x = P.items[P.i], key = e.key.toUpperCase(), idx = "1234".indexOf(key) >= 0 ? "1234".indexOf(key) : L.indexOf(key);
    if (x.it.type === "mc" && key.length === 1 && idx >= 0 && !x.done && !x.gone.includes(idx)) { x.pick = idx; vPractice(); e.preventDefault(); }
    else if (e.key === "Enter") { e.preventDefault(); x.done ? next() : check(); }
    else if (key === "H" && !e.target.matches("input")) hint();
  }
});

/* ================= ORAL ================= */
function startOral(items, title) { if (!items.length) return toast("Og'zaki savollar yo'q"); O = { title, i: 0, items: items.map(it => ({ it, txt: "", open: false, got: [] })) }; go("ogzaki"); }
function vOral() {
  const x = O.items[O.i], it = x.it, s = SM[it.s], n = O.items.length;
  view.innerHTML = '<div class="qhead"><button type="button" class="btn gh sm" data-quit>✕</button><span class="small muted num">' + (O.i + 1) + " / " + n + '</span><div class="prog"><i style="width:' + (O.i / n * 100) + '%"></i></div><span class="small" style="font-weight:700">' + esc(O.title) + "</span></div>" +
    '<article class="qcard"><span class="pill">' + esc(s.short) + " · og'zaki / yozma</span><div class=\"qtext\">" + fmt(it.text) + "</div>" +
    '<label class="muted small" for="otx">Javobingizni yozing yoki ovoz chiqarib ayting — keyin namuna fikrlar bilan solishtiring</label><textarea id="otx" class="txt" style="margin-top:6px">' + esc(x.txt) + "</textarea>" +
    (x.open ? '<div class="fb ne"><b>Javobda bo\'lishi kerak bo\'lgan asosiy fikrlar — o\'zingizda borlarini belgilang</b>' + it.keys.map((k, j) => '<label class="check"><input type="checkbox" data-g="' + j + '"' + (x.got.includes(j) ? " checked" : "") + "><span>" + fmt(k) + "</span></label>").join("") + '<div class="small" style="margin-top:10px;font-weight:700">Natija: ' + x.got.length + " / " + it.keys.length + "</div></div>" : "") +
    '<div class="acts"><span></span>' + (x.open ? '<button type="button" class="btn" data-next>' + (O.i === n - 1 ? "Yakunlash" : "Keyingi savol →") + "</button>" : '<button type="button" class="btn" data-open>Namuna fikrlarni ko\'rish</button>') + "</div></article>";
  const ta = $("#otx"); ta.oninput = () => x.txt = ta.value;
  view.onclick = e => {
    if (e.target.closest("[data-open]")) { x.open = true; return vOral(); }
    const g = e.target.closest("[data-g]"); if (g) { const j = +g.dataset.g; x.got = g.checked ? [...x.got, j] : x.got.filter(v => v !== j); $(".fb .small").textContent = "Natija: " + x.got.length + " / " + it.keys.length; return; }
    if (e.target.closest("[data-next]")) { const r = x.got.length / it.keys.length; record(it, r >= 0.7, r >= 0.9 ? 4 : r >= 0.7 ? 3 : r >= 0.4 ? 2 : 1, 0); if (O.i < n - 1) { O.i++; vOral(); window.scrollTo(0, 0); } else { toast("Og'zaki mashq yakunlandi"); O = null; go("bugun"); } }
    if (e.target.closest("[data-quit]")) { O = null; go("bugun"); }
  };
}

/* ================= EXAM ================= */
function startExam(sid, k, op) {
  op = op || {};
  const s = SM[sid], c = s.controls.find(x => x.k === k); const tp = op.topics || (c.topics === "all" ? s.topics.map((x, i) => i + 1) : c.topics);
  if (!tp.length) return toast("Bu nazorat uchun test yo'q");
  const pool = ITEMS.filter(x => x.s === sid && x.type !== "oral" && tp.includes(x.ti + 1));
  const n = op.n ? Math.min(op.n, pool.length) : Math.min(c.topics === "all" ? 40 : 25, Math.max(10, tp.length * 3), pool.length);
  const per = {}; tp.forEach(t => per[t] = shuffle(pool.filter(x => x.ti + 1 === t)));
  const pick = []; let r = 0; while (pick.length < n) { let added = false; for (const t of tp) { if (per[t][r]) { pick.push(per[t][r]); added = true; if (pick.length >= n) break; } } if (!added) break; r++; }
  E = { s: sid, k, back: op.back || "", ball: op.ball || 0, target: op.target || 0, tag: op.tag || "", title: op.title || (s.short + " · " + k + " simulyatsiyasi"), i: 0, items: shuffle(pick).map(it => ({ it, ord: it.type === "mc" ? shuffle([0, 1, 2, 3]) : null, pick: null, inp: "", flag: false, conf: "sure", ms: 0 })), end: Date.now() + (op.min ? op.min * 60000 : n * 90000), mark: Date.now(), confirm: false };
  go("imtihon");
}
const clock = s => Math.floor(s / 60) + ":" + pad(s % 60);
function tick() { const left = Math.max(0, Math.round((E.end - Date.now()) / 1000)); const el = $("#tm"); if (el) { el.textContent = clock(left); el.classList.toggle("low", left < 120); } if (left <= 0) submitExam(); }
function vExam() {
  clearInterval(timerId); timerId = setInterval(tick, 1000);
  const x = E.items[E.i], it = x.it, n = E.items.length, answered = y => y.it.type === "mc" ? y.pick !== null : String(y.inp).trim() !== "";
  const nav = E.items.map((y, j) => '<button type="button" data-go="' + j + '" class="' + (y.flag ? "f " : answered(y) ? "a " : "") + (j === E.i ? "cur" : "") + '">' + (j + 1) + "</button>").join("");
  let body;
  if (E.confirm) {
    const un = E.items.filter(y => !answered(y)).length, fl = E.items.filter(y => y.flag).length;
    body = '<article class="qcard"><h2 style="font-size:22px">Yakunlashni tasdiqlang</h2><p class="muted">' + (un ? un + " ta savolga javob berilmagan. " : "Barcha savollarga javob berilgan. ") + (fl ? fl + " ta savol \"keyinroq\" deb belgilangan." : "") + '</p><p class="small muted">Topshirgandan keyin javoblarni o\'zgartirib bo\'lmaydi.</p><div class="acts"><button type="button" class="btn gh" data-back>Davom etish</button><button type="button" class="btn" data-submit>Topshirish va tekshirish</button></div></article>';
  } else {
    const opts = it.type === "mc" ? '<div class="opts">' + x.ord.map((oi, k) => '<button type="button" class="opt ' + (x.pick === k ? "sel" : "") + '" data-k="' + k + '"><span class="k">' + L[k] + "</span><span>" + fmt(it.opts[oi]) + "</span></button>").join("") + "</div>" : '<label class="muted small" for="eans">Javob (son, 0,25 yoki 1/4)</label><div style="margin-top:6px"><input id="eans" class="ans num" inputmode="decimal" autocomplete="off" value="' + esc(x.inp) + '"></div>';
    body = '<article class="qcard"><div class="row" style="justify-content:space-between"><b>' + (E.i + 1) + '-savol</b><button type="button" class="chip" data-flag aria-pressed="' + x.flag + '">⚑ Keyinroq qaytish</button></div><div class="qtext">' + fmt(it.text) + "</div>" + opts +
      '<div class="conf">Ishonchingiz: <button type="button" class="chip" data-conf="guess" aria-pressed="' + (x.conf === "guess") + '">Taxmin</button><button type="button" class="chip" data-conf="sure" aria-pressed="' + (x.conf === "sure") + '">Ishonaman</button></div>' +
      '<div class="acts"><button type="button" class="btn gh" data-prev' + (E.i ? "" : " disabled") + '>← Oldingi</button><button type="button" class="btn" data-nx>' + (E.i === n - 1 ? "Yakunlash…" : "Keyingi →") + "</button></div></article>";
  }
  view.innerHTML = '<div class="qhead"><b>' + esc(E.title) + '</b><span style="margin-left:auto" class="small muted">Javob: ' + E.items.filter(answered).length + "/" + n + '</span><span class="timer" id="tm">' + clock(Math.max(0, Math.round((E.end - Date.now()) / 1000))) + "</span></div>" +
    '<div class="exam"><aside class="card" style="padding:14px"><div class="small" style="font-weight:700;margin-bottom:10px">Savollar</div><div class="navg">' + nav + '</div><div class="tiny muted" style="margin:10px 0">■ javob · ⚑ keyinroq</div><button type="button" class="btn gh sm" style="width:100%" data-fin>Yakunlash…</button></aside>' + body + "</div>";
  const inp = $("#eans"); if (inp) { inp.focus(); inp.oninput = () => { x.inp = inp.value; }; }
  const move = j => { E.items[E.i].ms += Date.now() - E.mark; E.mark = Date.now(); E.i = j; E.confirm = false; vExam(); };
  view.onclick = e => {
    const k = e.target.closest("[data-k]"); if (k) { x.pick = +k.dataset.k; return vExam(); }
    const g = e.target.closest("[data-go]"); if (g) return move(+g.dataset.go);
    const c = e.target.closest("[data-conf]"); if (c) { x.conf = c.dataset.conf; return vExam(); }
    if (e.target.closest("[data-flag]")) { x.flag = !x.flag; return vExam(); }
    if (e.target.closest("[data-prev]")) return move(E.i - 1);
    if (e.target.closest("[data-nx]")) { if (E.i < n - 1) return move(E.i + 1); E.confirm = true; return vExam(); }
    if (e.target.closest("[data-fin]")) { E.confirm = true; return vExam(); }
    if (e.target.closest("[data-back]")) { E.confirm = false; return vExam(); }
    if (e.target.closest("[data-submit]")) submitExam();
  };
}
function submitExam() {
  if (!E) return; clearInterval(timerId);
  E.items[E.i].ms += Date.now() - E.mark;
  const res = E.items.map(x => { const ok = x.it.type === "mc" ? x.pick !== null && x.ord[x.pick] === 0 : numEq(x.inp, x.it.ans); const ans = x.it.type === "mc" ? x.pick !== null : String(x.inp).trim() !== "";
    if (ans) record(x.it, ok, !ok ? 1 : x.conf === "guess" ? 2 : 3, x.ms);
    return { it: x.it, ok, ans, conf: x.conf, ms: x.ms, flag: x.flag, pickTxt: x.it.type === "mc" ? (x.pick !== null ? x.it.opts[x.ord[x.pick]] : "") : x.inp }; });
  const sc = res.filter(r => r.ok).length;
  S.ex.push({ s: E.s, k: E.k, tag: E.tag, sc, n: res.length, pct: Math.round(sc / res.length * 100), at: Date.now() }); if (S.ex.length > 80) S.ex = S.ex.slice(-80); save();
  LAST = { kind: "imtihon", title: E.title, back: E.back, s: E.s, k: E.k, tag: E.tag, ball: E.ball, target: E.target, items: res, at: Date.now() };
  E = null; go("natija");
}

/* ================= RESULT ================= */
let RF = "all";
function vResult() {
  const R0 = LAST, n = R0.items.length, sc = R0.items.filter(r => r.ok).length, pct = Math.round(sc / n * 100);
  const by = {}; R0.items.forEach(r => { const k = r.it.s + "." + r.it.ti; (by[k] = by[k] || { s: r.it.s, ti: r.it.ti, n: 0, ok: 0 }); by[k].n++; if (r.ok) by[k].ok++; });
  const topics = Object.values(by).sort((a, b) => a.ok / a.n - b.ok / b.n);
  const sureWrong = R0.items.filter(r => !r.ok && r.conf === "sure" && (r.ans !== false)).length, guessRight = R0.items.filter(r => r.ok && r.conf === "guess").length;
  const C = 2 * Math.PI * 62, col = pct >= 90 ? "var(--ok)" : pct >= 60 ? "var(--br)" : "var(--ba)";
  const grade = pct >= 90 ? "5 (a'lo)" : pct >= 70 ? "4 (yaxshi)" : pct >= 60 ? "3 (qoniqarli)" : "2";
  const prev = R0.kind === "imtihon" ? S.ex.filter(e => e.s === R0.s && e.k === R0.k && (e.tag || "") === (R0.tag || "")).slice(-2, -1)[0] : null;
  const bl = R0.ball ? Math.round(sc / n * R0.ball * 10) / 10 : null;
  const maxMs = Math.max(...R0.items.map(r => r.ms || 0), 1), avgMs = avg(R0.items.map(r => r.ms || 0));
  const weakest = topics[0];
  const list = R0.items.map((r, j) => ({ r, j })).filter(({ r }) => RF === "all" || (RF === "wrong" && !r.ok) || (RF === "flag" && r.flag));
  view.innerHTML = '<div class="top"><div><div class="eyebrow">' + esc(R0.title) + '</div><h1 class="h1">Natija va tahlil</h1></div><div class="row"><a class="btn gh" href="#' + (R0.back || (R0.ball ? "yakuniy" : "bugun")) + '">' + (R0.back ? "Nazorat sahifasi" : R0.ball ? "Yakuniy bo'lim" : "Bosh sahifa") + '</a>' + (R0.items.some(r => !r.ok) ? '<button type="button" class="btn" data-redo>Xatolarni qayta ishlash</button>' : "") + "</div></div>" +
    '<div class="grid g3"><div class="card" style="text-align:center"><svg class="ring" viewBox="0 0 150 150"><circle cx="75" cy="75" r="62" fill="none" stroke="var(--line)" stroke-width="12"/><circle cx="75" cy="75" r="62" fill="none" stroke="' + col + '" stroke-width="12" stroke-linecap="round" stroke-dasharray="' + (C * pct / 100) + " " + C + '" transform="rotate(-90 75 75)"/><text x="75" y="84" text-anchor="middle" font-size="30" font-weight="800" fill="currentColor">' + pct + '%</text></svg><div style="font-weight:700">' + sc + " / " + n + ' to\'g\'ri</div>' + (bl !== null ? '<div class="small" style="margin-top:4px"><b class="num">' + bl + " / " + R0.ball + ' ball</b> ' + (R0.target ? (bl >= R0.target ? '<span class="pill ok">maqsad bajarildi</span>' : '<span class="pill ' + (bl >= R0.target - 4 ? "wa" : "ba") + '">maqsadgacha ' + Math.round((R0.target - bl) * 10) / 10 + "</span>") : "") + "</div>" : '<div class="muted small">Sillabus shkalasi bo\'yicha: ' + grade + "</div>") + (prev ? '<div class="small" style="margin-top:6px">Oldingi urinish: ' + prev.pct + "% → " + pct + "% " + (pct >= prev.pct ? '<span class="pill ok">+' + (pct - prev.pct) + "</span>" : '<span class="pill ba">' + (pct - prev.pct) + "</span>") + "</div>" : "") + "</div>" +
    '<div class="card"><b>Mavzular bo\'yicha</b><div class="bars" style="margin-top:12px">' + topics.slice(0, 6).map(t => { const p = Math.round(t.ok / t.n * 100); return '<div class="bar"><div class="t"><span>' + esc(SM[t.s].topics[t.ti].t) + '</span><b class="num">' + t.ok + "/" + t.n + '</b></div><div class="m"><i style="width:' + p + "%;background:" + (p < 60 ? "var(--ba)" : p < 85 ? "var(--wa)" : "var(--ok)") + '"></i></div></div>'; }).join("") + "</div></div>" +
    '<div class="card"><b>Vaqt</b><div class="spark" style="margin-top:14px">' + R0.items.map(r => '<i class="' + ((r.ms || 0) > avgMs * 1.8 ? "t" : "") + '" style="height:' + Math.max(6, (r.ms || 0) / maxMs * 100) + '%"></i>').join("") + '</div><div class="muted small" style="margin-top:8px">O\'rtacha ' + Math.round(avgMs / 1000) + " soniya. To'q ustunlar — o'rtachadan ancha sekin savollar.</div></div></div>" +
    '<div class="grid g2" style="margin-top:12px"><div class="card"><b>Ishonch kalibrovkasi</b><p class="small" style="margin:8px 0 0">' + (sureWrong ? '<span class="pill ba">' + sureWrong + "</span> ta \"ishonchli xato\" — eng xavflisi: noto'g'ri tushuncha mustahkamlangan. Ular takrorlash navbatida birinchi bo'lib qaytadi." : "Ishonch bilan berilgan javoblarda xato yo'q — zo'r.") + (guessRight ? " " + guessRight + " ta savolni taxmin bilan topdingiz — ular ham takrorlanadi." : "") + "</p></div>" +
    '<div class="card"><b>Tavsiya</b><p class="small" style="margin:8px 0 12px">' + (weakest && weakest.ok / weakest.n < 0.85 ? "Eng kuchsiz mavzu — <b>" + esc(SM[weakest.s].topics[weakest.ti].t) + "</b>. Nazariyani qayta o'qib, mavzu testini ishlang." : "Natija yaxshi. Bilim saqlanib qolishi uchun takrorlashni o'tkazib yubormang.") + "</p>" + (weakest ? '<a class="btn sm" href="#mavzu-' + weakest.s + "-" + (weakest.ti + 1) + '">Mavzuni ochish</a>' : "") + "</div></div>" +
    '<div class="row" style="justify-content:space-between;flex-wrap:wrap;margin:26px 0 12px"><h2 class="h2" style="margin:0">Savollar tahlili</h2><div class="row" style="gap:6px;flex-wrap:wrap">' + [["all", "Hammasi " + n], ["wrong", "Xato " + (n - sc)], ["flag", "Belgilangan " + R0.items.filter(r => r.flag).length]].map(([k, t]) => '<button type="button" class="chip" data-f="' + k + '" aria-pressed="' + (RF === k) + '">' + t + "</button>").join("") + "</div></div>" +
    '<div class="list">' + (list.length ? list.map(({ r, j }) => { const it = r.it; const right = it.type === "mc" ? it.opts[0] : it.ans; return '<div class="li ' + (r.ok ? "ok" : "ba") + '"><div class="small muted">' + (j + 1) + "-savol · " + esc(SM[it.s].topics[it.ti].t) + '</div><div style="font-weight:600;margin:4px 0">' + fmt(it.text) + '</div><div class="small">' + (r.ok ? '<span style="color:var(--okt)">✓ ' + fmt(right) + "</span>" : '<span style="color:var(--bat)">Sizning javob: ' + (r.pickTxt !== "" && r.pickTxt != null ? fmt(r.pickTxt) : "berilmagan") + '</span><br><span style="color:var(--okt)">To\'g\'ri: ' + fmt(right) + "</span>") + '<div class="muted" style="margin-top:4px">' + fmt(it.exp) + "</div></div></div>"; }).join("") : '<div class="empty">Bu filtrda savol yo\'q</div>') + "</div>";
  view.onclick = e => {
    const f = e.target.closest("[data-f]"); if (f) { RF = f.dataset.f; return vResult(); }
    if (e.target.closest("[data-redo]")) startPractice(shuffle(R0.items.filter(r => !r.ok).map(r => r.it)), "Xatolar ustida ishlash", "mashq");
  };
}

/* ================= REVIEW ================= */
function vReview() {
  const due = dueItems(), wr = wrongItems(), now = Date.now();
  const fc = [...Array(7)].map((_, i) => { const a = +today() + i * DAY, b = a + DAY; return ITEMS.filter(it => !S.hide[it.s] && S.q[it.id] && (i === 0 ? S.q[it.id].due < b : S.q[it.id].due >= a && S.q[it.id].due < b)).length; });
  const mx = Math.max(...fc, 1);
  const groups = {}; wr.forEach(it => (groups[it.s] = groups[it.s] || []).push(it));
  view.innerHTML = '<div class="top"><div><div class="eyebrow">FSRS algoritmi — unutishdan oldin takrorlash</div><h1 class="h1">Takrorlash</h1></div></div>' +
    '<div class="grid g2"><div class="card hero"><div class="lab">Hozir navbatda</div><div class="big" style="margin:8px 0 14px">' + due.length + '<span class="unit">savol</span></div>' + (due.length ? '<button type="button" class="btn" style="background:#fff;color:var(--br)" data-due>Takrorlashni boshlash</button>' : '<div class="lab">Navbat bo\'sh. Yangi mavzular ishlang — ular avtomatik shu yerga tushadi.</div>') + "</div>" +
    '<div class="card"><b>Keyingi 7 kun</b><div class="spark" style="height:90px;margin-top:14px">' + fc.map((v, i) => '<i class="' + (i === 0 ? "t" : "") + '" style="height:' + Math.max(4, v / mx * 100) + '%" title="' + v + '"></i>').join("") + '</div><div class="week" style="margin-top:6px">' + fc.map((v, i) => { const d = new Date(+today() + i * DAY); return "<div>" + (i === 0 ? "Bugun" : ["Ya", "Du", "Se", "Ch", "Pa", "Ju", "Sh"][d.getDay()]) + "<br><b>" + v + "</b></div>"; }).join("") + "</div></div></div>" +
    '<div class="row" style="justify-content:space-between;flex-wrap:wrap;margin:28px 0 12px"><h2 class="h2" style="margin:0">Xatolar daftari</h2>' + (wr.length ? '<button type="button" class="btn sm" data-allw>Barcha xatolarni yechish · ' + wr.length + "</button>" : "") + "</div>" +
    (wr.length ? Object.keys(groups).map(sid => '<h3 style="font-size:16px;margin:18px 0 8px">' + esc(SM[sid].name) + ' <span class="pill ba">' + groups[sid].length + '</span></h3><div class="list">' + groups[sid].slice(0, 30).map(it => { const st = S.q[it.id]; return '<div class="li ba"><div class="small muted">' + esc(SM[sid].topics[it.ti].t) + " · " + st.n + " marta ishlangan · " + (st.due <= now ? "takrorlash vaqti keldi" : "keyingisi " + dstr(new Date(st.due))) + '</div><div style="font-weight:600;margin:4px 0 8px">' + fmt(it.text) + '</div><button type="button" class="btn sm gh" data-one="' + it.id + '">Qayta yechish</button></div>'; }).join("") + "</div>").join("") : '<div class="empty">Xatolar daftari bo\'sh. Testlarda xato qilgan savollaringiz shu yerga yig\'iladi.</div>');
  view.onclick = e => {
    if (e.target.closest("[data-due]")) return startPractice(due.slice(0, 40), "Takrorlash", "takror");
    if (e.target.closest("[data-allw]")) return startPractice(shuffle(wr).slice(0, 40), "Xatolar daftari", "mashq");
    const o = e.target.closest("[data-one]"); if (o) startPractice([IM[o.dataset.one]], "Xatoni qayta yechish", "mashq");
  };
}

/* ================= CALENDAR ================= */
function vCalendar() {
  const all = allControls(), cw = currentWeek(); const weeks = {};
  all.forEach(x => { const w = Math.floor((x.d - semStart()) / DAY / 7) + 1; (weeks[w] = weeks[w] || []).push(x); });
  view.innerHTML = '<div class="top"><div><div class="eyebrow">Semestr boshlanishi: ' + dstr(parseD(S.start)) + " · hozir " + cw + '-hafta</div><h1 class="h1">Nazoratlar kalendari</h1><p class="lead">Barcha fanlarning JN, ON va YN muddatlari sillabuslardagi haftalar asosida. Aniq sana ma\'lum bo\'lsa — uni kiriting, reja va takrorlash shunga moslashadi.</p></div></div>' +
    (() => { const ks = Object.keys(weeks).map(Number).sort((a, b) => a - b); const past = ks.filter(w => weeks[w].every(x => daysTo(x.d) < 0)), cur = ks.filter(w => !past.includes(w)); return (past.length ? '<details class="card" style="margin-bottom:14px"><summary style="cursor:pointer;font-weight:700">O\'tgan nazoratlar · ' + past.reduce((n, w) => n + weeks[w].length, 0) + ' ta</summary>' + wkHtml(past) + '</details>' : '') + wkHtml(cur); })();
  function wkHtml(list) { return list.map(w => { const ws = new Date(+semStart() + (w - 1) * 7 * DAY), we = new Date(+ws + 6 * DAY);
      return '<div class="wk"><div class="d">' + (w >= 16 ? "Sessiya" : w + "-hafta") + (w === cw ? ' <span class="pill">hozir</span>' : "") + "<span>" + dstr(ws) + " – " + dstr(we) + "</span></div><div>" + weeks[w].map(x => { const n = daysTo(x.d), key = x.s.id + ":" + x.c.k;
        return '<div class="ev ' + (n < 0 ? "past" : "") + '"><span class="tx"><b>' + esc(x.s.short) + " · " + esc(x.c.k) + '</b> <span class="muted small">' + esc(x.c.form) + " · " + x.c.ball + ' ball</span><br><span class="small muted">' + esc(x.c.desc) + '</span></span><span class="small num">' + (x.topics.length ? "Tayyorlik " + ctrlReady(x) + "%" : "") + '</span><input type="date" class="txt" style="max-width:160px;min-height:38px;font-size:14px;padding:6px 10px" aria-label="' + esc(x.s.short + " " + x.c.k) + ' sanasi" data-date="' + esc(key) + '" value="' + iso(x.d) + '">' + (x.topics.length && n >= 0 ? '<button type="button" class="btn sm" data-sim="' + esc(key) + '">Simulyatsiya</button>' : "") + "</div>"; }).join("") + "</div></div>"; }).join(""); }
  view.onclick = e => { const b = e.target.closest("[data-sim]"); if (b) { const [sid, k] = b.dataset.sim.split(":"); startExam(sid, k); } };
  view.onchange = e => { const i = e.target.closest("[data-date]"); if (i && i.value) { S.dates[i.dataset.date] = i.value; save(); toast("Sana saqlandi"); vCalendar(); } };
}

/* ================= SETTINGS ================= */
function openSettings() {
  const lay = $("#layer");
  lay.innerHTML = '<div class="modal" role="dialog" aria-modal="true" aria-labelledby="stt"><div class="card"><div class="row" style="justify-content:space-between;margin-bottom:16px"><h2 id="stt" style="font-size:22px">Sozlamalar</h2><button type="button" class="btn gh sm" data-close aria-label="Yopish">✕</button></div>' +
    '<div class="field"><label for="sname">Ismingiz</label><input id="sname" class="txt" value="' + esc(S.name) + '" placeholder="Og\'abek"></div>' +
    '<div class="field"><label for="sstart">Semestr boshlangan sana</label><input id="sstart" type="date" class="txt" value="' + esc(S.start) + '"><span class="tiny muted">Barcha nazorat sanalari shu sanadan haftalar bo\'yicha hisoblanadi.</span></div>' +
    '<div class="field"><label for="sgoal">Kunlik maqsad</label><select id="sgoal" class="txt">' + [10, 20, 30, 50].map(v => "<option" + (S.goal === v ? " selected" : "") + ' value="' + v + '">' + v + " ta savol</option>").join("") + "</select></div>" +
    '<div class="field"><label>Fanlar</label>' + SUBJ.map(s => '<label class="check"><input type="checkbox" data-sub="' + s.id + '"' + (S.hide[s.id] ? "" : " checked") + "><span>" + esc(s.name) + "</span></label>").join("") + "</div>" +
    '<div class="acts"><button type="button" class="btn gh" data-reset>Progressni tozalash</button><button type="button" class="btn" data-save>Saqlash</button></div><div id="rz"></div></div></div>';
  const close = () => { lay.innerHTML = ""; };
  lay.onclick = e => {
    if (e.target.classList.contains("modal") || e.target.closest("[data-close]")) return close();
    if (e.target.closest("[data-save]")) { S.name = $("#sname").value.trim().slice(0, 40); if ($("#sstart").value) S.start = $("#sstart").value; S.goal = +$("#sgoal").value; lay.querySelectorAll("[data-sub]").forEach(c => { if (c.checked) delete S.hide[c.dataset.sub]; else S.hide[c.dataset.sub] = 1; }); if (!visible().length) { S.hide = {}; } save(); close(); toast("Saqlandi"); route(); }
    if (e.target.closest("[data-reset]")) { $("#rz").innerHTML = '<div class="fb ba"><b>Barcha natijalar, takrorlash tarixi va xatolar o\'chadi.</b>Buni qaytarib bo\'lmaydi.<div class="acts" style="margin-top:10px"><button type="button" class="btn gh sm" data-no>Bekor qilish</button><button type="button" class="btn sm" style="background:var(--ba)" data-yes>Ha, tozalash</button></div></div>'; }
    if (e.target.closest("[data-no]")) $("#rz").innerHTML = "";
    if (e.target.closest("[data-yes]")) { const keep = { name: S.name, start: S.start, goal: S.goal, hide: S.hide, dates: S.dates }; S = Object.assign(fresh(), keep); save(); close(); toast("Progress tozalandi"); route(); }
  };
  document.addEventListener("keydown", function esck(ev) { if (ev.key === "Escape") { close(); document.removeEventListener("keydown", esck); } });
}
$("#setBtn").onclick = openSettings;

route();
}
