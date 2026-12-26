/**
 * Español WP 10 – Spielstand-Speicher
 * Diese Datei in die Google-Tabelle kopieren: Erweiterungen → Apps Script.
 * Das Skript hat nur Zugriff auf DIESE eine Tabelle.
 * @OnlyCurrentDoc
 */

// ===== Einstellungen =====
const ANZAHL_SPIELER = 15;      // so viele Logins legt "einrichten" an
const ZUSATZ_NR = [30];          // zusätzliche Logins (Lehrkraft), legt "einrichten" bei Bedarf nach
const MAX_FEHLVERSUCHE = 5;     // danach wird die Nummer kurz gesperrt
const SPERRE_MINUTEN = 5;
const MUENZEN_WIEDERHOLUNG = 2; // Münzen für eine Wiederholung ohne Verbesserung
const MAX_BELOHNTE_WDH_PRO_TAG = 3;
const MUENZEN_DAILY_PRO_STERN = 5; // Tages-Challenge: 1x pro Tag
const RETO_MUENZEN = 60;           // Belohnung, wenn alle 3 Retos de la semana geschafft sind
const LEVEL_XP = [0, 50, 120, 220, 350, 500, 700, 950, 1250, 1600, 2000, 2500];

// Shop-Katalog wird automatisch von der Website geladen (keine Änderung hier nötig)
const KATALOG_URL = "https://phhirsch.github.io/wpspa10/shop.json";
let ITEMS = {}, SLOTS = [], DEFAULT = {}, HITEMS = {}, HSLOTS = [], HDEFAULT = {}, HSTAGES = [0], HYARD = {}, CITEMS = {}, CLOHN = {}, CPETS = [];
function loadCat() {
  const cache = CacheService.getScriptCache(), props = PropertiesService.getScriptProperties();
  let t = cache.get("cat");
  if (!t) {
    try {
      const r = UrlFetchApp.fetch(KATALOG_URL + "?t=" + Date.now(), { muteHttpExceptions: true });
      if (r.getResponseCode() !== 200) throw new Error("http");
      t = r.getContentText(); JSON.parse(t);
      cache.put("cat", t, 600);
      try { props.setProperty("cat", t); } catch (x) {}
    } catch (e) { t = props.getProperty("cat") || '{"items":{},"slots":[],"default":{}}'; }
  }
  const c = JSON.parse(t);
  ITEMS = {}; Object.keys(c.items).forEach(id => { const a = c.items[id]; ITEMS[id] = { slot: a[0], price: a[1], lvl: a[2] || 0, months: a[3] || null, adv: a[4] || 0 }; });
  SLOTS = c.slots; DEFAULT = c.default;
  HITEMS = {}; const h = c.house || { items: {}, slots: [], default: {}, stages: [0], yardStage: {} };
  Object.keys(h.items).forEach(id => { const a = h.items[id]; HITEMS[id] = { slot: a[0], price: a[1], lvl: a[2] || 0, months: a[3] || null, stars: a[4] || 0, adv: a[5] || 0 }; });
  HSLOTS = h.slots; HDEFAULT = h.default; HSTAGES = h.stages; HYARD = h.yardStage;
  const q = c.city || { items: {}, rewards: {}, pets: [] }; CITEMS = q.items; CLOHN = q.rewards; CPETS = q.pets || [];
}
/** Nach dem Einfügen einmal ausführen, um den Katalog-Zugriff zu testen. */
function katalogTesten() { CacheService.getScriptCache().remove("cat"); loadCat(); Logger.log(Object.keys(ITEMS).length + " Shop-Teile geladen."); }

// Spalten im Blatt "Spieler"
const C = {NR:0, PIN:1, MUENZEN:2, GEKAUFT:3, AVATAR:4, FEHL:5, GESPERRT:6, LOGIN:7, EIGEN:8, HAUS:9, FEHLER:10, EXTRA:11, PARTIDAS:12, CIUDAD:13};
const MAX_PARTIDAS = 3;          // so viele angefangene Spiele werden pro Spieler gespeichert
const TZ = "Europe/Berlin";

/** Einmal ausführen: legt die Blätter an. */
function einrichten() {
  const ss = SpreadsheetApp.getActive();
  let sp = ss.getSheetByName("Spieler");
  if (!sp) sp = ss.insertSheet("Spieler", 0);
  if (sp.getLastRow() === 0) {
    sp.appendRow(["Nr", "PIN", "Münzen", "Gekauft", "Avatar", "Fehlversuche", "Gesperrt bis", "Letzter Login", "Eigene PIN", "Haus", "Fehler-Kiste"]);
    sp.getRange("B:B").setNumberFormat("@");
    const rows = [];
    for (let i = 1; i <= ANZAHL_SPIELER; i++) {
      rows.push([i, String(Math.floor(Math.random() * 10000)).padStart(4, "0"), 0, "", "", 0, "", "", "", "", ""]);
    }
    sp.getRange(2, 1, rows.length, 11).setValues(rows);
    sp.setFrozenRows(1);
    sp.getRange("1:1").setFontWeight("bold");
  }
  /* fehlende Zusatz-Logins (z. B. Nr. 30 für die Lehrkraft) nachtragen – bestehende Zeilen bleiben unverändert */
  const haveNr = sp.getLastRow() > 1 ? sp.getRange(2, 1, sp.getLastRow() - 1, 1).getValues().map(r => Number(r[0])) : [];
  ZUSATZ_NR.filter(n => haveNr.indexOf(n) < 0).forEach(n => sp.appendRow([n, String(Math.floor(Math.random() * 10000)).padStart(4, "0"), 0, "", "", 0, "", "", "", "", ""]));
  let er = ss.getSheetByName("Ergebnisse");
  if (!er) er = ss.insertSheet("Ergebnisse", 1);
  if (er.getLastRow() === 0) {
    er.appendRow(["Zeitpunkt", "Nr", "Spiel", "Fehler", "Sterne", "Münzen +", "Durchgang", "Zeit (s)", "Aufgaben"]);
    er.setFrozenRows(1);
    er.getRange("1:1").setFontWeight("bold");
  }
  ensureSheets();
  uebersicht();
  katalogTesten();
}

function ensureSheets() {
  const ss = SpreadsheetApp.getActive();
  const er = ss.getSheetByName("Ergebnisse");
  if (er && er.getRange(1, 8).getValue() === "") er.getRange(1, 8, 1, 2).setValues([["Zeit (s)", "Aufgaben"]]).setFontWeight("bold");
  if (!ss.getSheetByName("Übersicht")) ss.insertSheet("Übersicht", 0);
}

function doGet() { return out({ ok: true, msg: "Español WP 10 Speicher läuft." }); }

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(28000);
    const d = JSON.parse(e.postData.contents);
    return out(handle(d));
  } catch (err) {
    return out({ ok: false, error: "server" });
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}

function out(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function handle(d) {
  if (!d || typeof d.action !== "string") return { ok: false, error: "bad" };
  loadCat();
  if (d.action === "scores") return { ok: true, scores: scores() };
  if (d.action === "houses") return { ok: true, houses: houses(), city: cityCfg().name || "" };
  const a = auth(d);
  if (a.error) return { ok: false, error: a.error };
  const p = a.p;
  switch (d.action) {
    case "login":
      p.sh.getRange(p.row, C.LOGIN + 1).setValue(new Date());
      if (Array.isArray(d.stats)) d.stats.slice(0, 5).forEach(x => addStat(p, x && x.g, x, false));
      return { ok: true, state: state(p) };
    case "result": return result(p, d);
    case "buy": return buy(p, d);
    case "equip": return equip(p, d);
    case "setpin": return setPin(p, d);
    case "house": return equipHouse(p, d);
    case "prefs": return prefs(p, d);
    case "savegame": return saveGame(p, d);
    case "loadgame": return loadGame(p, d);
    case "delsave": return delSave(p, d);
    case "citysuggest": return citySuggest(p, d);
    case "cityvote": return cityVote(p, d);
    case "cityset": return citySet(p, d);
    case "teacher": return teacherData(p);
    case "resetpin": return resetPin(p, d);
    case "ciudadsave": return ciudadSave(p, d);
    case "ciudadbuy": return ciudadBuy(p, d);
    case "ciudadlohn": return ciudadLohn(p, d);
    case "sticker": return sticker(p, d);
    case "kmhit": return kmHit(p, d);
    case "kmset": return kmSet(p, d);
    case "hirsch": return hirschSet(p, d);
  }
  return { ok: false, error: "bad" };
}

function players() {
  const sh = SpreadsheetApp.getActive().getSheetByName("Spieler");
  return { sh: sh, v: sh.getDataRange().getValues() };
}
function player(nr) {
  const P = players();
  for (let i = 1; i < P.v.length; i++) {
    if (String(P.v[i][C.NR]).trim() === String(nr)) return { sh: P.sh, row: i + 1, v: P.v[i] };
  }
  return null;
}

function auth(d) {
  const nr = String(d.nr || "").trim(), pin = String(d.pin || "").trim();
  if (!/^\d{1,4}$/.test(nr) || !/^\d{4}$/.test(pin)) return { error: "login" };
  const p = player(nr);
  if (!p) return { error: "login" };
  const until = p.v[C.GESPERRT] instanceof Date ? p.v[C.GESPERRT].getTime() : 0;
  if (until > Date.now()) return { error: "locked" };
  const realPin = String(p.v[C.PIN]).trim().padStart(4, "0");
  if (realPin !== pin) {
    const f = (Number(p.v[C.FEHL]) || 0) + 1;
    if (f >= MAX_FEHLVERSUCHE) {
      p.sh.getRange(p.row, C.FEHL + 1, 1, 2).setValues([[0, new Date(Date.now() + SPERRE_MINUTEN * 60000)]]);
      return { error: "locked" };
    }
    p.sh.getRange(p.row, C.FEHL + 1).setValue(f);
    return { error: "login" };
  }
  if (Number(p.v[C.FEHL]) > 0 || p.v[C.GESPERRT]) p.sh.getRange(p.row, C.FEHL + 1, 1, 2).setValues([[0, ""]]);
  return { p: p };
}

/** Eigene PIN setzen. Spalte "Eigene PIN" = "ja" heißt: selbst gewählt.
 *  Zurücksetzen: neue Start-PIN in Spalte B eintragen und "ja" in Spalte I löschen. */
function setPin(p, d) {
  const np = String(d.newpin || "").trim(), nr = String(p.v[C.NR]).trim();
  if (!/^\d{4}$/.test(np)) return { ok: false, error: "login" };
  const weak = /^(\d)\1{3}$/.test(np) || ["1234", "2345", "3456", "4567", "5678", "6789", "0123", "4321", "9876", "1212", "6969"].indexOf(np) >= 0 || np === nr.padStart(4, "0");
  if (weak) return { ok: false, error: "weakpin" };
  if (np === String(p.v[C.PIN]).trim().padStart(4, "0")) return { ok: false, error: "samepin" };
  if (p.sh.getRange(1, C.EIGEN + 1).getValue() === "") p.sh.getRange(1, C.EIGEN + 1).setValue("Eigene PIN").setFontWeight("bold");
  p.sh.getRange(p.row, C.PIN + 1).setNumberFormat("@").setValue(np);
  p.sh.getRange(p.row, C.EIGEN + 1).setValue("ja");
  p.v[C.PIN] = np; p.v[C.EIGEN] = "ja";
  return { ok: true, state: state(p) };
}

function owned(v) { return String(v[C.GEKAUFT] || "").split(",").map(s => s.trim()).filter(s => ITEMS[s] || HITEMS[s]); }
function hfam(s) { return s.indexOf("yard") === 0 ? "yard" : s.indexOf("roofx") === 0 ? "roofx" : s; }
function houseOf(v) {
  let e = {};
  try { e = JSON.parse(v[C.HAUS] || "{}"); } catch (x) {}
  const r = Object.assign({}, HDEFAULT);
  HSLOTS.forEach(s => { if (HITEMS[e[s]] && HITEMS[e[s]].slot === hfam(s)) r[s] = e[s]; });
  return r;
}
function stageOf(stars) { let s = 0; HSTAGES.forEach((t, i) => { if (stars >= t) s = i; }); return s; }
function reviewOf(v) { try { const a = JSON.parse(v[C.FEHLER] || "[]"); return Array.isArray(a) ? a : []; } catch (x) { return []; } }
function cleanList(a) { return Array.isArray(a) ? a.slice(0, 40).map(x => String(x).slice(0, 60)).filter(Boolean) : []; }
function equippedOf(v) {
  let e = {};
  try { e = JSON.parse(v[C.AVATAR] || "{}"); } catch (x) {}
  const r = Object.assign({}, DEFAULT);
  SLOTS.forEach(s => { if (ITEMS[e[s]] && ITEMS[e[s]].slot === s) r[s] = e[s]; });
  const n = Math.floor(Number(e.num));
  if (e.num !== undefined && e.num !== "" && n >= 0 && n <= 99) r.num = n;
  return r;
}
function extrasOf(v) { try { const e = JSON.parse(v[C.EXTRA] || "{}"); return e && typeof e === "object" ? e : {}; } catch (x) { return {}; } }
function setExtras(p, e) {
  if (p.sh.getRange(1, C.EXTRA + 1).getValue() === "") p.sh.getRange(1, C.EXTRA + 1).setValue("Extras").setFontWeight("bold");
  p.sh.getRange(p.row, C.EXTRA + 1).setValue(JSON.stringify(e)); p.v[C.EXTRA] = JSON.stringify(e);
}
/** Wunsch-Artikel (Mi objetivo) und gewählter Titel speichern. */
function prefs(p, d) {
  const e = extrasOf(p.v);
  if ("wish" in d) { const w = String(d.wish || ""); if (w && !ITEMS[w] && !HITEMS[w]) return { ok: false, error: "bad" }; e.wish = w; }
  if ("title" in d) { const t = String(d.title || ""); if (!/^[a-z0-9-]{0,24}$/.test(t)) return { ok: false, error: "bad" }; e.title = t; }
  setExtras(p, e);
  return { ok: true, state: state(p) };
}

/* ===== Angefangene Spiele ("Guardar y salir"), max. MAX_PARTIDAS, älteste fliegt raus ===== */
function partidasOf(v) { try { const e = JSON.parse(v[C.PARTIDAS] || "{}"); return e && typeof e === "object" ? e : {}; } catch (x) { return {}; } }
function setPartidas(p, e) {
  if (p.sh.getRange(1, C.PARTIDAS + 1).getValue() === "") p.sh.getRange(1, C.PARTIDAS + 1).setValue("Partidas").setFontWeight("bold");
  p.sh.getRange(p.row, C.PARTIDAS + 1).setValue(JSON.stringify(e)); p.v[C.PARTIDAS] = JSON.stringify(e);
}
function savesList(v) { const e = partidasOf(v), o = {}; Object.keys(e).forEach(k => o[k] = Object.assign({ t: e[k].t }, e[k].m)); return o; }
function saveGame(p, d) {
  const key = String(d.key || ""), st = String(d.s || ""), m = d.m || {};
  if (!/^[a-z0-9-]{1,60}$/.test(key) || !st || st.length > 12000) return { ok: false, error: "bad" };
  const clip = (x, n) => String(x || "").slice(0, n);
  const meta = { title: clip(m.title, 60), icon: clip(m.icon, 8), url: clip(m.url, 120), stage: Number(m.stage) || 0, stages: Number(m.stages) || 0, solved: Number(m.solved) || 0, total: Number(m.total) || 0 };
  if (!/^[a-z0-9-]+\.html(\?[a-z0-9=&-]*)?$/.test(meta.url)) return { ok: false, error: "bad" };
  const e = partidasOf(p.v); e[key] = { t: Date.now(), m: meta, s: st };
  const ks = Object.keys(e).sort((a, b) => e[b].t - e[a].t); ks.slice(MAX_PARTIDAS).forEach(k => delete e[k]);
  setPartidas(p, e);
  return { ok: true, state: state(p) };
}
function loadGame(p, d) { const e = partidasOf(p.v)[String(d.key || "")]; return { ok: true, s: e ? e.s : "", t: e ? e.t : 0 }; }
function delSave(p, d) { const e = partidasOf(p.v), k = String(d.key || ""); if (e[k]) { delete e[k]; setPartidas(p, e); } return { ok: true, state: state(p) }; }

/* ===== Retos de la semana: jede Woche (Mo–So) 3 Aufgaben, alle geschafft = RETO_MUENZEN ===== */
const NOPLAY = ["daily", "review", "reto"];
const RETOS = {
  jugar3:   { t: "Juega 3 juegos", de: "3 Spiele spielen", n: 3, f: (w, x) => w.filter(r => NOPLAY.indexOf(r[2]) < 0).length },
  dias3:    { t: "Juega en 3 días distintos", de: "An 3 verschiedenen Tagen spielen", n: 3, f: (w, x) => Object.keys(w.reduce((a, r) => (a[x.day(r)] = 1, a), {})).length },
  diario:   { t: "Vence 2 veces al Jefe del día", de: "2x den Jefe del día spielen", n: 2, f: (w, x) => w.filter(r => r[2] === "daily").length },
  perfecto: { t: "1 juego sin ningún error", de: "1 Spiel ganz ohne Fehler", n: 1, f: (w, x) => w.filter(r => NOPLAY.indexOf(r[2]) < 0 && String(r[3]) !== "" && Number(r[3]) === 0 && !Number(r[9])).length },
  tres:     { t: "⭐⭐⭐ en un juego", de: "3 Sterne in einem Spiel", n: 1, f: (w, x) => w.filter(r => NOPLAY.indexOf(r[2]) < 0 && Number(r[4]) >= 3).length },
  dificil:  { t: "1 juego en modo difícil", de: "1 Spiel im Modo difícil", n: 1, f: (w, x) => w.filter(r => /-dificil$/.test(r[2])).length },
  errores:  { t: "Vence al Monstruo de los Errores", de: "Die Fehler-Kiste spielen (leer = geschafft)", n: 1, f: (w, x) => x.boxEmpty ? 1 : w.filter(r => r[2] === "review").length },
  conj:     { t: "Juega a El Conjugador", de: "1x El Conjugador (mind. 10 Antworten)", n: 1, f: (w, x) => w.filter(r => r[2] === "conjugador").length }
};
function weekInfo() {
  const now = new Date(), dow = Number(Utilities.formatDate(now, TZ, "u")); // 1 = Montag
  const mon = Utilities.formatDate(new Date(now.getTime() - (dow - 1) * 864e5), TZ, "yyyy-MM-dd");
  const wn = Math.round(new Date(mon + "T12:00:00Z").getTime() / (7 * 864e5));
  return { key: mon, ids: [["jugar3", "dias3", "diario"][wn % 3], ["perfecto", "tres", "dificil"][wn % 3], ["errores", "conj"][wn % 2]] };
}
function retosOf(p, res) {
  const W = weekInfo(), day = r => r[0] instanceof Date ? Utilities.formatDate(r[0], TZ, "yyyy-MM-dd") : "";
  const wk = res.filter(r => day(r) >= W.key && r[2] !== "reto");
  const x = { day: day, boxEmpty: reviewOf(p.v).length === 0 };
  const list = W.ids.map(id => { const R = RETOS[id], have = Math.min(R.n, R.f(wk, x)); return { id: id, t: R.t, de: R.de, n: R.n, have: have, done: have >= R.n }; });
  return { week: W.key, list: list, reward: RETO_MUENZEN, claimed: extrasOf(p.v).retoW === W.key };
}
function allResults() {
  const er = SpreadsheetApp.getActive().getSheetByName("Ergebnisse");
  return er.getDataRange().getValues().slice(1);
}
function levelOf(xp) { let l = 0; LEVEL_XP.forEach(t => { if (xp >= t) l++; }); return l; }

function state(p) {
  const all = allResults();
  const res = all.filter(r => String(r[1]) === String(p.v[C.NR]));
  const meta = all.reduce((a, r) => a + (Number(r[5]) || 0), 0);
  const perfect = {}, days = {}, adv = {};
  const stars = {}, plays = {};
  let xp = 0, home = false, improved = false, daily = 0;
  res.forEach(r => {
    const g = r[2], s = Number(r[4]) || 0;
    xp += Number(r[5]) || 0;
    if (r[0] instanceof Date) {
      const t = Utilities.formatDate(r[0], TZ, "u H").split(" ").map(Number);
      if (t[0] >= 6 || t[1] >= 15 || t[1] < 7) home = true;
    }
    if (r[0] instanceof Date) days[Utilities.formatDate(r[0], TZ, "yyyy-MM-dd")] = 1;
    if (g.indexOf("adv-") === 0) adv[g] = 1;
    if (g === "reto") return;
    if (g === "daily") { daily++; return; }
    if (g !== "review" && String(r[3]) !== "" && Number(r[3]) === 0 && !Number(r[9])) perfect[g] = 1;
    if (g === "review") return;
    if (plays[g] && s > (stars[g] || 0)) improved = true;
    stars[g] = Math.max(stars[g] || 0, s);
    plays[g] = (plays[g] || 0) + 1;
  });
  const today = Utilities.formatDate(new Date(), TZ, "yyyy-MM-dd");
  const dailyToday = res.some(r => r[2] === "daily" && r[0] instanceof Date && Utilities.formatDate(r[0], TZ, "yyyy-MM-dd") === today);
  const sk = streakOf(days, today);
  return {
    acc: accOf(res), teacher: isTeacher(p), city: cityState(p.v[C.NR]), ciudad: ciudadOf(p.v), km: kmPub(p.v[C.NR]), hirsch: hirschMsg(),
    adv: Object.keys(adv).length, meta: meta, perfect: Object.keys(perfect), streak: sk.now, streakToday: !!days[today], streakBest: sk.best,
    fresh: !p.v[C.AVATAR], mustSetPin: String(p.v[C.EIGEN] || "").trim() !== "ja", nr: String(p.v[C.NR]), coins: Number(p.v[C.MUENZEN]) || 0,
    owned: owned(p.v), equipped: equippedOf(p.v), stars: stars, house: houseOf(p.v), review: reviewOf(p.v),
    saves: savesList(p.v), wish: extrasOf(p.v).wish || "", title: extrasOf(p.v).title || "", retos: retosOf(p, res),
    starsTotal: Object.keys(stars).reduce((a, k) => a + stars[k], 0),
    xp: xp, level: levelOf(xp), stats: { plays: res.filter(r => r[2] !== "reto").length, home: home, improved: improved, daily: daily, dailyToday: dailyToday }
  };
}

/** Racha: Tage in Folge (heute oder gestern endend) und beste Serie. */
function streakOf(days, today) {
  const ds = Object.keys(days).sort(), DAY = 864e5, t = k => new Date(k + "T12:00:00Z").getTime();
  let best = 0, run = 0, prev = null;
  ds.forEach(k => { run = prev !== null && Math.round((t(k) - t(prev)) / DAY) === 1 ? run + 1 : 1; best = Math.max(best, run); prev = k; });
  const gap = prev ? Math.round((t(today) - t(prev)) / DAY) : 99;
  return { now: gap <= 1 ? run : 0, best: best };
}

function result(p, d) {
  const game = String(d.game || "");
  const mistakes = Math.floor(Number(d.mistakes));
  const secs = Math.max(0, Math.min(36000, Math.floor(Number(d.secs) || 0)));
  const total = Math.floor(Number(d.total) || 0);
  const hints = Math.max(0, Math.min(200, Math.floor(Number(d.hints) || 0)));
  if (!/^[a-z0-9-]{1,40}$/.test(game) || !(mistakes >= 0 && mistakes < 1000)) return { ok: false, error: "bad" };
  let stars;
  if (total > 0 && total <= 300) { const q = (mistakes + hints / 4) / total; stars = q <= 0.1 ? 3 : q <= 0.25 ? 2 : 1; }
  else stars = mistakes <= 2 ? 3 : mistakes <= 6 ? 2 : 1;
  const prev = allResults().filter(r => String(r[1]) === String(p.v[C.NR]) && r[2] === game);
  const best = prev.reduce((m, r) => Math.max(m, Number(r[4]) || 0), 0);
  const today = Utilities.formatDate(new Date(), TZ, "yyyy-MM-dd");
  const todayCount = prev.filter(r => r[0] instanceof Date && Utilities.formatDate(r[0], TZ, "yyyy-MM-dd") === today).length;
  let earned;
  if (game === "daily") earned = todayCount === 0 ? stars * MUENZEN_DAILY_PRO_STERN : 0;
  else if (game === "review") earned = todayCount === 0 ? stars * 3 : 0;
  else if (prev.length === 0) earned = 10 + stars * 10 - Math.min(10, hints); // jede Hilfe ab Stufe 2 kostet 1 Münze, höchstens 10
  else if (stars > best) earned = (stars - best) * 10;
  else earned = todayCount < MAX_BELOHNTE_WDH_PRO_TAG ? MUENZEN_WIEDERHOLUNG : 0;
  const er = SpreadsheetApp.getActive().getSheetByName("Ergebnisse");
  if (er.getRange(1, 10).getValue() === "") er.getRange(1, 10).setValue("Hilfen").setFontWeight("bold");
  er.appendRow([new Date(), Number(p.v[C.NR]), game, mistakes, stars, earned, prev.length + 1, secs, total || "", hints]);
  if (d.stat) addStat(p, game, d.stat, true);
  const coins = (Number(p.v[C.MUENZEN]) || 0) + earned;
  p.sh.getRange(p.row, C.MUENZEN + 1).setValue(coins);
  p.v[C.MUENZEN] = coins;
  const wrong = cleanList(d.wrong), fixed = cleanList(d.fixed);
  setBox(p, wrong, fixed);
  let retoNew = false;
  const rt = retosOf(p, allResults().filter(r => String(r[1]) === String(p.v[C.NR])));
  if (!rt.claimed && rt.list.every(r => r.done)) {
    SpreadsheetApp.getActive().getSheetByName("Ergebnisse").appendRow([new Date(), Number(p.v[C.NR]), "reto", "", 0, RETO_MUENZEN, 1, 0, ""]);
    const c2 = (Number(p.v[C.MUENZEN]) || 0) + RETO_MUENZEN;
    p.sh.getRange(p.row, C.MUENZEN + 1).setValue(c2); p.v[C.MUENZEN] = c2;
    const ex = extrasOf(p.v); ex.retoW = rt.week; setExtras(p, ex);
    retoNew = true;
  }
  try { const cc = CacheService.getScriptCache(); if (!cc.get("uebT")) { cc.put("uebT", "1", 120); uebersicht(); } } catch (x) {}
  const perfectNew = mistakes === 0 && !hints && game !== "daily" && game !== "review" && !prev.some(r => String(r[3]) !== "" && Number(r[3]) === 0 && !Number(r[9]));
  return { ok: true, retoNew: retoNew, perfectNew: perfectNew, earned: earned, stars: stars, first: prev.length === 0, improved: prev.length > 0 && stars > best, daily: game === "daily", review: game === "review", state: state(p) };
}

function buy(p, d) {
  const it = ITEMS[d.item] || HITEMS[d.item];
  if (!it || it.price <= 0) return { ok: false, error: "bad" };
  const o = owned(p.v);
  if (o.indexOf(d.item) >= 0) return { ok: false, error: "owned" };
  if (it.months) {
    const m = Number(Utilities.formatDate(new Date(), TZ, "M"));
    if (it.months.indexOf(m) < 0) return { ok: false, error: "season" };
  }
  if (it.lvl && state(p).level < it.lvl) return { ok: false, error: "level" };
  if (it.stars && state(p).starsTotal < it.stars) return { ok: false, error: "stars" };
  if (it.adv && (state(p).adv || 0) < it.adv) return { ok: false, error: "adv" };
  const coins = Number(p.v[C.MUENZEN]) || 0;
  if (coins < it.price) return { ok: false, error: "coins" };
  o.push(d.item);
  p.sh.getRange(p.row, C.MUENZEN + 1, 1, 2).setValues([[coins - it.price, o.join(",")]]);
  p.v[C.MUENZEN] = coins - it.price; p.v[C.GEKAUFT] = o.join(",");
  return { ok: true, state: state(p) };
}

function equip(p, d) {
  const want = d.equipped || {};
  const o = owned(p.v);
  const e = {};
  for (const s of SLOTS) {
    const id = want[s] || DEFAULT[s];
    const it = ITEMS[id];
    if (!it || it.slot !== s || (it.price > 0 && o.indexOf(id) < 0)) return { ok: false, error: "bad" };
    e[s] = id;
  }
  if (want.num !== undefined && want.num !== "" && want.num !== null) {
    const n = Math.floor(Number(want.num));
    if (!(n >= 0 && n <= 99)) return { ok: false, error: "bad" };
    e.num = n;
  }
  p.sh.getRange(p.row, C.AVATAR + 1).setValue(JSON.stringify(e));
  p.v[C.AVATAR] = JSON.stringify(e);
  return { ok: true, state: state(p) };
}

/** Haus speichern (frei kombinierbar, nur gekaufte Teile). */
function equipHouse(p, d) {
  const want = d.house || {}, o = owned(p.v), st = stageOf(state(p).starsTotal), e = {};
  for (const s of HSLOTS) {
    let id = want[s] || HDEFAULT[s];
    const it = HITEMS[id];
    if (!it || it.slot !== hfam(s) || (it.price > 0 && o.indexOf(id) < 0)) return { ok: false, error: "bad" };
    if (hfam(s) === "yard" && st < (HYARD[s] || 99)) id = HDEFAULT[s];
    e[s] = id;
  }
  p.sh.getRange(1, C.HAUS + 1).setValue("Haus");
  p.sh.getRange(p.row, C.HAUS + 1).setValue(JSON.stringify(e));
  p.v[C.HAUS] = JSON.stringify(e);
  return { ok: true, state: state(p) };
}

/** Nachbarschaft: alle Häuser (nur Nummern). */
function houses() {
  const stars = {}, P = players(), out = [];
  allResults().forEach(r => { const g = r[2], nr = String(r[1]); if (!g || NOPLAY.indexOf(g) >= 0) return; stars[nr] = stars[nr] || {}; stars[nr][g] = Math.max(stars[nr][g] || 0, Number(r[4]) || 0); });
  for (let i = 1; i < P.v.length; i++) {
    const v = P.v[i], nr = String(v[C.NR]); if (!nr || (!v[C.AVATAR] && !stars[nr])) continue;
    const st = Object.keys(stars[nr] || {}).reduce((a, k) => a + stars[nr][k], 0);
    const q = ciudadOf(v);
    out.push({ nr: nr, h: houseOf(v), eq: equippedOf(v), st: st, r: q.room || null, s: (q.s || []).map(x => x[0]), a: q.l && q.l["astas"] !== undefined ? 1 : 0 });
  }
  return out;
}

/** Account der Lehrkraft (Nr. 30): erscheint nicht in den Top-3-Listen (Haus, Münzen usw. bleiben). */
const NOSCORE = ["30"];

/** Top 3 pro Spiel: wenigste Fehler, bei Gleichstand schnellste Zeit. */
function scores() {
  const best = {}, xp = {};
  const res = allResults();
  res.forEach(r => {
    const g = r[2], nr = String(r[1]);
    xp[nr] = (xp[nr] || 0) + (Number(r[5]) || 0);
    if (!g || NOPLAY.indexOf(g) >= 0 || NOSCORE.indexOf(nr) >= 0) return;
    const m = Number(r[3]) || 0, h = Number(r[9]) || 0, t = (Number(r[7]) || 99999) + h * 100000;
    best[g] = best[g] || {};
    const b = best[g][nr];
    if (!b || m < b.m || (m === b.m && t < b.t)) best[g][nr] = { m: m, t: t };
  });
  const P = players(), eq = {};
  for (let i = 1; i < P.v.length; i++) eq[String(P.v[i][C.NR])] = equippedOf(P.v[i]);
  const out = {};
  Object.keys(best).forEach(g => {
    out[g] = Object.keys(best[g]).map(nr => ({ nr: nr, mistakes: best[g][nr].m, secs: best[g][nr].t % 100000 === 99999 ? null : best[g][nr].t % 100000, o: best[g][nr].t }))
      .sort((a, b) => a.mistakes - b.mistakes || a.o - b.o).slice(0, 3)
      .map(x => Object.assign(x, { eq: eq[x.nr] || DEFAULT, level: levelOf(xp[x.nr] || 0) }));
  });
  return out;
}

/** Blatt "Übersicht": eine Zeile pro Spieler, eine Spalte pro Spiel (beste Sterne). */
function uebersicht() {
  ensureSheets();
  const ss = SpreadsheetApp.getActive(), sh = ss.getSheetByName("Übersicht");
  const P = players(), res = allResults();
  const games = [...new Set(res.map(r => r[2]).filter(g => g && NOPLAY.indexOf(g) < 0))].sort();
  const data = {};
  res.forEach(r => {
    const nr = String(r[1]); data[nr] = data[nr] || { xp: 0, g: {}, last: null, daily: 0 };
    const d = data[nr]; d.xp += Number(r[5]) || 0;
    if (r[0] instanceof Date && (!d.last || r[0] > d.last)) d.last = r[0];
    if (r[2] === "reto") return;
    if (r[2] === "daily") d.daily++; else d.g[r[2]] = Math.max(d.g[r[2]] || 0, Number(r[4]) || 0);
  });
  const rows = [["Nr", "Level", "XP", "Münzen", "Zuletzt gespielt", "Tages-Challenges"].concat(games)];
  for (let i = 1; i < P.v.length; i++) {
    const nr = String(P.v[i][C.NR]); if (!nr) continue;
    const d = data[nr] || { xp: 0, g: {}, last: "", daily: 0 };
    rows.push([Number(nr), levelOf(d.xp), d.xp, Number(P.v[i][C.MUENZEN]) || 0, d.last || "", d.daily]
      .concat(games.map(g => d.g[g] ? "⭐".repeat(d.g[g]) : "–")));
  }
  sh.clearContents();
  sh.getRange(1, 1, rows.length, rows[0].length).setValues(rows);
  sh.getRange(1, 1, 1, rows[0].length).setFontWeight("bold");
  sh.setFrozenRows(1); sh.setFrozenColumns(1);
  if (rows.length > 1) sh.getRange(2, 5, rows.length - 1, 1).setNumberFormat("dd.MM. HH:mm");
}

/* ===== Lehrkraft-Ansicht (lehrer.html), nur für diese Nummern ===== */
const LEHRER = ["30"];
function isTeacher(p) { return LEHRER.indexOf(String(p.v[C.NR]).trim()) >= 0; }
function sheetOf(name, head) {
  const ss = SpreadsheetApp.getActive(); let sh = ss.getSheetByName(name);
  if (!sh && head) { sh = ss.insertSheet(name); sh.appendRow(head); sh.setFrozenRows(1); }
  return sh;
}
/* Blatt "Statistik": ein Eintrag pro Spielrunde. Gleiche Start-ID = gleiche Runde, der letzte Eintrag zählt. */
const STAT_KOPF = ["Zeitpunkt", "Nr", "Spiel", "Start-ID", "Fertig", "Aufgaben", "1. Versuch richtig", "Falsche Antworten", "Davon sehr schnell", "Hilfen", "Aktive Zeit (s)", "Falsch"];
function addStat(p, game, x, done) {
  if (!x || typeof x !== "object" || !/^[a-z0-9-]{1,40}$/.test(String(game || ""))) return;
  const n = (v, m) => Math.max(0, Math.min(m, Math.floor(Number(v) || 0)));
  if (!n(x.n, 400)) return;
  const w = (Array.isArray(x.w) ? x.w : []).slice(0, 12).map(s => String(s).replace(/[<>]/g, "").slice(0, 90));
  sheetOf("Statistik", STAT_KOPF).appendRow([new Date(), Number(p.v[C.NR]), String(game), String(n(x.id, 9e14)), done ? 1 : 0, n(x.n, 400), n(x.f, 400), n(x.v, 999), n(x.fw, 999), n(x.h, 999), n(x.s, 36000), JSON.stringify(w)]);
}
/* Trefferquote einer Runde: 1 = fehlerfrei. Hilfen (Stufe 2 und 3) zählen halb wie ein Fehler. */
function quote(r) {
  const t = Number(r[8]) || 0, m = Number(r[3]) || 0, h = Number(r[9]) || 0;
  if (!t || t > 300) return [0.4, 0.6, 0.8, 0.95][Number(r[4]) || 0] || 0.4;
  return Math.max(0, 1 - (m + h / 2) / t);
}
/* Pro Spiel: [jetzt, Stand am letzten Montag], jeweils das Beste der letzten 3 Runden (Hard mode zählt mit) */
function accOf(res) {
  const W = weekInfo().key, now = {}, old = {};
  res.forEach(r => {
    const g = String(r[2]).replace(/-(hard|dificil)$/, ""); if (!g || g === "reto") return;
    const q = quote(r); (now[g] = now[g] || []).push(q);
    if (r[0] instanceof Date && Utilities.formatDate(r[0], TZ, "yyyy-MM-dd") < W) (old[g] = old[g] || []).push(q);
  });
  const best = a => a ? Math.round(Math.max.apply(null, a.slice(-3)) * 100) / 100 : null, o = {};
  Object.keys(now).forEach(g => o[g] = [best(now[g]), best(old[g])]);
  return o;
}
function teacherData(p) {
  if (!isTeacher(p)) return { ok: false, error: "teacher" };
  const P = players(), pl = [], ts = d => d instanceof Date ? d.getTime() : 0;
  for (let i = 1; i < P.v.length; i++) {
    const v = P.v[i], nr = String(v[C.NR]).trim(); if (!nr || NOSCORE.indexOf(nr) >= 0) continue;
    pl.push({ nr: nr, coins: Number(v[C.MUENZEN]) || 0, login: ts(v[C.LOGIN]), own: String(v[C.EIGEN]).trim() === "ja", pin: String(v[C.EIGEN]).trim() === "ja" ? "" : String(v[C.PIN]).padStart(4, "0"), eq: equippedOf(v), review: reviewOf(v) });
  }
  const st = sheetOf("Statistik"), city = cityCfg();
  return { ok: true, players: pl, km: kmCfg(), hirsch: hirschMsg(),
    res: allResults().map(r => [ts(r[0]), String(r[1]), r[2], Number(r[3]) || 0, Number(r[4]) || 0, Number(r[5]) || 0, Number(r[7]) || 0, Number(r[8]) || 0, Number(r[9]) || 0]),
    stat: st ? st.getDataRange().getValues().slice(1).map(r => [ts(r[0]), String(r[1]), r[2], String(r[3]), Number(r[4]) || 0, Number(r[5]) || 0, Number(r[6]) || 0, Number(r[7]) || 0, Number(r[8]) || 0, Number(r[9]) || 0, Number(r[10]) || 0, String(r[11] || "[]")]) : [],
    city: { name: city.name || "", phase: city.phase || "", list: cityRows().map(x => ({ i: x.i, nr: x.nr, t: x.t, s: x.s, n: cityRows().filter(y => String(y.vote) === String(x.i)).length })) } };
}
/** Neue Start-PIN für eine Spielerin / einen Spieler. Beim nächsten Login muss eine eigene PIN gewählt werden. */
function resetPin(p, d) {
  if (!isTeacher(p)) return { ok: false, error: "teacher" };
  const q = player(String(d.who || "").trim()); if (!q || NOSCORE.indexOf(String(q.v[C.NR]).trim()) >= 0) return { ok: false, error: "bad" };
  const pin = String(Math.floor(Math.random() * 10000)).padStart(4, "0");
  q.sh.getRange(q.row, C.PIN + 1).setNumberFormat("@").setValue(pin);
  q.sh.getRange(q.row, C.EIGEN + 1).setValue("");
  q.sh.getRange(q.row, C.FEHL + 1, 1, 2).setValues([[0, ""]]);
  return { ok: true, pin: pin };
}

/* ===== Namenswahl für die Stadt: "" → vorschlag → abstimmung → fertig (gesteuert in lehrer.html) ===== */
function cityCfg() { try { return JSON.parse(PropertiesService.getScriptProperties().getProperty("city") || "{}"); } catch (x) { return {}; } }
function setCity(c) { PropertiesService.getScriptProperties().setProperty("city", JSON.stringify(c)); }
const CITY_KOPF = ["Nr", "Vorschlag", "Freigabe", "Stimme für Zeile"];
function cityRows() {
  const sh = sheetOf("Stadtname"); if (!sh) return [];
  return sh.getDataRange().getValues().slice(1).map((r, k) => ({ i: k + 2, nr: String(r[0]), t: String(r[1] || ""), s: String(r[2] || ""), vote: r[3] || "" })).filter(x => x.nr);
}
function cityState(nr) {
  const c = cityCfg(), o = { name: c.name || "", phase: c.phase || "" };
  if (o.phase !== "vorschlag" && o.phase !== "abstimmung") return o;
  const R = cityRows(), me = R.find(x => x.nr === String(nr));
  o.mine = me ? me.t : ""; o.status = me ? me.s : ""; o.vote = me ? me.vote : "";
  if (o.phase === "abstimmung") o.opts = R.filter(x => x.t && x.s === "ok").map(x => ({ i: x.i, t: x.t }));
  return o;
}
function cityMine(p) {
  const sh = sheetOf("Stadtname", CITY_KOPF), nr = String(p.v[C.NR]).trim();
  let me = cityRows().find(x => x.nr === nr);
  if (!me) { sh.appendRow([Number(nr), "", "", ""]); me = cityRows().find(x => x.nr === nr); }
  return { sh: sh, i: me.i };
}
function citySuggest(p, d) {
  if (cityCfg().phase !== "vorschlag") return { ok: false, error: "city" };
  const t = String(d.text || "").replace(/\s+/g, " ").trim();
  if (t.length < 2 || t.length > 20 || !/^[A-Za-zÀ-ÖØ-öø-ÿ0-9][A-Za-zÀ-ÖØ-öø-ÿ0-9 .'’!&-]*$/.test(t)) return { ok: false, error: "cityname" };
  const m = cityMine(p); m.sh.getRange(m.i, 2, 1, 2).setValues([[t, ""]]);
  return { ok: true, state: state(p) };
}
function cityVote(p, d) {
  if (cityCfg().phase !== "abstimmung") return { ok: false, error: "city" };
  const x = cityRows().find(r => String(r.i) === String(d.i) && r.t && r.s === "ok"); if (!x) return { ok: false, error: "bad" };
  const m = cityMine(p); m.sh.getRange(m.i, 4).setValue(x.i);
  return { ok: true, state: state(p) };
}
function citySet(p, d) {
  if (!isTeacher(p)) return { ok: false, error: "teacher" };
  const c = cityCfg(), sh = sheetOf("Stadtname", CITY_KOPF);
  if (d.row) { const x = cityRows().find(r => String(r.i) === String(d.row)); if (!x) return { ok: false, error: "bad" }; sh.getRange(x.i, 3).setValue(d.ok ? "ok" : "nein"); }
  if ("phase" in d) {
    const ph = String(d.phase); if (["", "vorschlag", "abstimmung", "fertig"].indexOf(ph) < 0) return { ok: false, error: "bad" };
    if (ph === "vorschlag" && d.fresh) { sh.clearContents(); sh.appendRow(CITY_KOPF); }
    if (ph === "fertig") c.name = String(d.name || "").replace(/[<>]/g, "").trim().slice(0, 20);
    if (ph === "" && d.clear) c.name = "";
    c.phase = ph; setCity(c);
  }
  return teacherData(p);
}

/* ===== 3D-Stadt (ciudad.html): Haustier, Einrichtung, Belohnungen, Sticker, Klassenmonster, Nachricht vom Hirsch =====
   Preise und Belohnungen stehen in shop.json unter "city". */
function ciudadOf(v) { try { const e = JSON.parse(v[C.CIUDAD] || "{}"); return e && typeof e === "object" ? e : {}; } catch (x) { return {}; } }
function setCiudad(p, e) {
  if (p.sh.getRange(1, C.CIUDAD + 1).getValue() === "") p.sh.getRange(1, C.CIUDAD + 1).setValue("3D-Stadt").setFontWeight("bold");
  p.sh.getRange(p.row, C.CIUDAD + 1).setValue(JSON.stringify(e)); p.v[C.CIUDAD] = JSON.stringify(e);
}
function addCoins(p, n) { const c = Math.max(0, (Number(p.v[C.MUENZEN]) || 0) + n); p.sh.getRange(p.row, C.MUENZEN + 1).setValue(c); p.v[C.MUENZEN] = c; }
function cityHat(e, n) { return n === "" || (CITEMS[n] !== undefined && (!CITEMS[n] || (e.o || []).indexOf(n) >= 0)); }
function ciudadSave(p, d) {
  const e = ciudadOf(p.v), x = d.c || {};
  if (x.pet) { const a = String(x.pet.art || ""), n = String(x.pet.name || ""); if (CPETS.indexOf(a) < 0 || !/^[A-Za-zÀ-ÿ]{2,12}$/.test(n)) return { ok: false, error: "bad" }; e.pet = { art: a, name: n }; }
  if (x.room) {
    const q = x.room, S = v => String(v === undefined || v === null ? "" : v).slice(0, 30), L = (a, n) => { const o = []; for (let i = 0; i < n; i++) o.push(S((Array.isArray(a) ? a : [])[i])); return o; };
    const r = { wand: S(q.wand), boden: S(q.boden), teppich: S(q.teppich), moebel: L(q.moebel, 6), bilder: L(q.bilder, 3) };
    if (![r.wand, r.boden, r.teppich].concat(r.moebel, r.bilder).every(n => cityHat(e, n))) return { ok: false, error: "bad" };
    e.room = r;
  }
  if (x.caso !== undefined) { const t = JSON.stringify(x.caso); if (t.length > 900) return { ok: false, error: "bad" }; e.caso = JSON.parse(t); }
  if (x.leido !== undefined) e.leido = String(x.leido).slice(0, 20);
  if (x.rol) e.rol = rolPruef(e.rol || {}, x.rol);
  if (x.fix || x.wrong) setBox(p, cleanList(x.wrong), cleanList(x.fix));
  setCiudad(p, e);
  return { ok: true, state: state(p) };
}
/** Rollenspiel in der Stadt: e = Erfahrung je Skill, h = Ausrüstung, a = angelegt, t = offene Truhen, s = Siege, c = Churros,
    w = Schritt im Einstieg, d = Brief gelesen, f = eigene Fehler, b = geklaute Münzen je Mancha. Erfahrung sinkt nie. */
const ROL_SK = ["ver", "pal", "gra", "fra", "com", "val"], ROL_G = ["lanza", "sarten", "farol", "gancho", "espada", "olla", "capa", "bumeran", "gazpacho"], ROL_MAX = 800;
function rolPruef(alt, q) {
  const Z = (x, m) => Math.max(0, Math.min(m, Math.floor(Number(x) || 0))), o = { e: {}, h: [], a: {}, t: [], f: {}, b: {} }, ae = alt.e || {}, qe = q.e || {};
  ROL_SK.forEach(k => { const v = Z(ae[k], 1e6); o.e[k] = Math.max(v, Math.min(v + ROL_MAX, Z(qe[k], 1e6))); });
  o.h = ROL_G.filter(k => (alt.h || []).concat(Array.isArray(q.h) ? q.h : []).indexOf(k) >= 0);
  ["hand", "schutz", "werk"].forEach(k => { const g = String((q.a || {})[k] || ""); if (o.h.indexOf(g) >= 0) o.a[k] = g; });
  for (let i = 0; i < 30; i++) if ((alt.t || []).concat(Array.isArray(q.t) ? q.t : []).indexOf(i) >= 0) o.t.push(i);
  o.s = Math.max(Z(alt.s, 1e5), Z(q.s, 1e5)); o.c = Z(q.c, 5); o.w = Math.max(Z(alt.w, 20), Z(q.w, 20)); o.d = alt.d || q.d ? 1 : 0;
  Object.keys(q.f || {}).filter(k => /^[a-z]{3}\d{1,3}$/.test(k)).slice(0, 60).forEach(k => { o.f[k] = Z(q.f[k], 3); });
  Object.keys(q.b || {}).filter(k => /^\d{1,2}$/.test(k)).slice(0, 12).forEach(k => { o.b[k] = Z(q.b[k], 10); });
  return o;
}
function setBox(p, wrong, fixed) {
  if (!wrong.length && !fixed.length) return;
  const list = reviewOf(p.v).filter(w => fixed.indexOf(w) < 0 && wrong.indexOf(w) < 0).concat(wrong).slice(-80);
  p.sh.getRange(1, C.FEHLER + 1).setValue("Fehler-Kiste");
  p.sh.getRange(p.row, C.FEHLER + 1).setValue(JSON.stringify(list));
  p.v[C.FEHLER] = JSON.stringify(list);
}
function ciudadBuy(p, d) {
  const n = String(d.item || ""), pr = CITEMS[n], e = ciudadOf(p.v); e.o = e.o || [];
  if (!pr) return { ok: false, error: "bad" };
  if (e.o.indexOf(n) >= 0) return { ok: false, error: "owned" };
  if ((Number(p.v[C.MUENZEN]) || 0) < pr) return { ok: false, error: "coins" };
  addCoins(p, -pr); e.o.push(n); setCiudad(p, e);
  return { ok: true, state: state(p) };
}
/** Belohnungen in der Stadt gibt es je Aufgabe genau einmal. e.l = { id: Münzen } */
function ciudadLohn(p, d) {
  const id = String(d.id || ""), mx = CLOHN[id], e = ciudadOf(p.v); e.l = e.l || {};
  if (mx === undefined) return { ok: false, error: "bad" };
  if (e.l[id] !== undefined) return { ok: true, earned: 0, state: state(p) };
  if (id === "astas") for (let i = 0; i < 10; i++) if (e.l["asta-" + i] === undefined) return { ok: false, error: "bad" };
  const n = d.n === undefined ? mx : Math.max(0, Math.min(mx, Math.floor(Number(d.n) || 0)));
  e.l[id] = n; setCiudad(p, e); addCoins(p, n);
  return { ok: true, earned: n, state: state(p) };
}
const STICKER = ["corazon", "estrella", "sol"];
function sticker(p, d) {
  const q = player(String(d.to || "").trim()), k = String(d.k || ""), me = String(p.v[C.NR]).trim();
  if (!q || STICKER.indexOf(k) < 0 || String(q.v[C.NR]).trim() === me) return { ok: false, error: "bad" };
  const e = ciudadOf(q.v), day = Utilities.formatDate(new Date(), TZ, "yyyy-MM-dd"); e.s = e.s || [];
  if (e.s.some(x => x[1] === me && x[2] === day)) return { ok: true, twice: true };
  e.s = e.s.concat([[k, me, day]]).slice(-12); setCiudad(q, e);
  return { ok: true };
}
/* Klassenmonster: ein gemeinsamer Stand für den Kurs. ziel = so viele richtige Antworten braucht der Kurs zusammen. */
const KM_TAG = 20, KM_LOHN = 50;   // höchstens so viele Treffer pro Kopf und Tag; Münzen beim Sieg für alle mit mindestens 5 Treffern
function kmCfg() { try { return JSON.parse(PropertiesService.getScriptProperties().getProperty("km") || "{}"); } catch (x) { return {}; } }
function kmSave(k) { PropertiesService.getScriptProperties().setProperty("km", JSON.stringify(k)); }
function kmPub(nr) {
  const k = kmCfg(), day = Utilities.formatDate(new Date(), TZ, "yyyy-MM-dd"), h = (k.hits || {})[String(nr).trim()] || {};
  return { an: k.an ? 1 : 0, id: k.id || 0, hp: k.hp || 0, z: k.ziel || 200, tasks: k.an ? k.tasks || [] : [], mine: h.n || 0, left: Math.max(0, KM_TAG - (h.d === day ? h.t : 0)), team: Object.keys(k.hits || {}).length, siege: k.siege || [] };
}
function kmHit(p, d) {
  const k = kmCfg(), nr = String(p.v[C.NR]).trim(), day = Utilities.formatDate(new Date(), TZ, "yyyy-MM-dd");
  if (!k.an || Number(d.id) !== Number(k.id)) return { ok: true, dmg: 0, state: state(p) };
  k.hits = k.hits || {}; const h = k.hits[nr] || { n: 0, t: 0, d: day }; if (h.d !== day) { h.d = day; h.t = 0; }
  const n = Math.max(0, Math.min(5, KM_TAG - h.t, Math.floor(Number(d.n) || 0))); h.n += n; h.t += n; if (n) k.hits[nr] = h;
  const dmg = NOSCORE.indexOf(nr) >= 0 ? 0 : n * 100 / Math.max(20, Number(k.ziel) || 200);
  k.hp = Math.max(0, Math.round((k.hp - dmg) * 100) / 100);
  let sieg = false;
  if (k.hp <= 0) {
    sieg = true; k.an = 0; k.siege = (k.siege || []).concat([{ d: day, n: Object.keys(k.hits).length, t: k.titel || "" }]).slice(-12);
    Object.keys(k.hits).forEach(x => { if (k.hits[x].n < 5) return; const q = x === nr ? p : player(x); if (q) addCoins(q, KM_LOHN); });
  }
  kmSave(k);
  return { ok: true, dmg: dmg, sieg: sieg, state: state(p) };
}
function kmSet(p, d) {
  if (!isTeacher(p)) return { ok: false, error: "teacher" };
  const k = kmCfg(), cl = (x, n) => String(x === undefined || x === null ? "" : x).replace(/[<>]/g, "").trim().slice(0, n);
  if (Array.isArray(d.tasks)) {
    const T = d.tasks.slice(0, 20).map(t => [cl(t[0], 110), cl(t[1], 110), (Array.isArray(t[2]) ? t[2] : []).slice(0, 4).map(a => cl(a, 40)).filter(Boolean), cl(t[3], 140)]).filter(t => t[0].indexOf("___") >= 0 && t[2].length > 1);
    if (T.length < 5) return { ok: false, error: "kmtasks" };
    k.tasks = T;
  }
  if (d.ziel !== undefined) k.ziel = Math.max(20, Math.min(2000, Math.floor(Number(d.ziel) || 200)));
  if (d.titel !== undefined) k.titel = cl(d.titel, 40);
  if (d.an === 1) { if (!k.tasks || k.tasks.length < 5) return { ok: false, error: "kmtasks" }; k.an = 1; k.hp = 100; k.hits = {}; k.id = Date.now(); }
  if (d.an === 0) k.an = 0;
  kmSave(k);
  return teacherData(p);
}
function hirschMsg() { try { return JSON.parse(PropertiesService.getScriptProperties().getProperty("hirsch") || '{"t":"","id":0}'); } catch (x) { return { t: "", id: 0 }; } }
function hirschSet(p, d) {
  if (!isTeacher(p)) return { ok: false, error: "teacher" };
  PropertiesService.getScriptProperties().setProperty("hirsch", JSON.stringify({ t: String(d.text || "").replace(/[<>]/g, "").trim().slice(0, 160), id: Date.now() }));
  return teacherData(p);
}
