/* Español WP 10 – gemeinsamer Spielmotor für Story-Spiele (aus efspa0; noType: Auswahl bleibt im Modo difícil)
   Jedes Spiel ruft JUEGO.start({...}) auf. Aufgabentypen: fixtext, gap, copy, choice, type, order, error.
   Konventionen wie english8: Spielstand in sessionStorage, Resume-Frage, nur weiter bei richtig,
   falsche Aufgaben kommen später wieder, am Ende E8.reportInto mit total. */
(function () {
  const CSS = `
  .hstep{margin:2px 0 8px} .copyw{text-align:center;background:var(--input);border:2px solid var(--accent);border-radius:14px;padding:18px 10px;margin:12px 0} .copyw .cw{font-size:34px;font-weight:800;letter-spacing:.03em} .copyw .hid{letter-spacing:.15em;color:var(--muted)}
  .ftx{line-height:2.1} .ftx .word{border-color:transparent;background:transparent;padding:1px 2px;margin:0;border-bottom:2px dotted var(--line)} .ftx .word.picked{border:2px solid var(--accent);background:var(--bubble)} .ftx .word.fixed{border:2px solid var(--ok)}
  .gapl span{margin:0 1px} .slot{font-size:17px;min-width:32px;height:38px;border-radius:9px;border:2px dashed var(--accent);background:var(--input);color:var(--accent);cursor:pointer;margin:0 3px;padding:0 6px;font-weight:800} .slot2{margin-top:8px} .slot.ok,.slot2.ok{border:2px solid var(--ok);color:var(--ok)} .slot.no,.slot2.no{border:2px solid var(--bad);color:var(--bad);animation:shake .35s}
  *{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
  body{margin:0;min-height:100vh;background:var(--bg);color:var(--txt);font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif;font-size:18px;line-height:1.45;padding-bottom:40px}
  main{max-width:880px;margin:0 auto;padding:10px 14px}
  .top{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px}
  a.back{color:var(--muted);text-decoration:none;font-size:15px}
  .tbtn{background:transparent;color:var(--txt);border:1.5px solid var(--line);border-radius:10px;padding:7px 12px;font-size:15px;cursor:pointer}
  .panel{background:var(--panel);border:1px solid var(--line);border-radius:16px;padding:18px;margin-top:12px;box-shadow:0 14px 40px rgba(0,0,0,.35)}
  .scene{padding:0;overflow:hidden}
  h1{font-size:30px;margin:6px 0;line-height:1.15} h2{font-size:23px;margin:4px 0 6px}
  .de{color:var(--muted);font-size:15px;font-style:italic;margin-top:4px}
  .tag{display:inline-block;background:var(--accent);color:var(--accentTxt);padding:3px 10px;font-size:12px;letter-spacing:.1em;text-transform:uppercase;border-radius:20px;font-weight:700}
  .center{text-align:center}
  .row{display:flex;gap:10px;flex-wrap:wrap;align-items:center}
  .row.c{justify-content:center}
  .btn{font-size:19px;padding:12px 20px;border-radius:12px;border:2px solid var(--line);background:var(--btn);color:var(--txt);cursor:pointer;font-weight:600;min-width:64px}
  .btn:active{transform:translateY(2px)}
  .btn.primary{background:var(--accent);border-color:var(--accent);color:var(--accentTxt)}
  .btn.right{border-color:var(--ok);background:rgba(76,255,154,.15);color:var(--ok)}
  .btn.wrong{border-color:var(--bad);background:rgba(255,90,110,.15);color:var(--bad);animation:shake .35s}
  .btn:disabled{opacity:.5}
  @keyframes shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
  @keyframes pop{0%{transform:scale(.6);opacity:0}70%{transform:scale(1.08)}100%{transform:scale(1);opacity:1}}
  .opts{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px;margin-top:12px}
  .who{display:flex;gap:12px;align-items:flex-start;background:var(--bubble);border-left:5px solid var(--accent);padding:10px 14px;border-radius:8px;margin:10px 0}
  .who .face{font-size:38px;line-height:1;flex:none}
  .who .face.av{width:48px;height:48px;border-radius:50%;overflow:hidden}
  .who b.n{display:block;font-size:13px;letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}
  .q{font-size:23px;font-weight:600;margin:10px 0 2px}
  .gap{display:inline-block;min-width:64px;border-bottom:3px solid var(--accent);text-align:center;padding:0 4px}
  .task{font-weight:700;color:var(--accent2);margin-top:6px}
  input.ty{font-size:22px;padding:11px 14px;border-radius:12px;border:2px solid var(--accent);background:var(--input);color:var(--txt);width:100%;max-width:520px}
  .acc{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}
  .acc button{font-size:20px;min-width:44px;padding:7px;border-radius:10px;border:2px solid var(--line);background:var(--btn);color:var(--txt)}
  .fb{min-height:26px;margin-top:12px;font-weight:700}
  .fb.good{color:var(--ok)} .fb.bad{color:var(--bad)}
  .fb .sol{display:block;margin-top:6px;color:var(--txt);font-weight:600}
  .fb .hint{display:block;font-weight:500;color:var(--txt);margin-top:4px}
  .line{min-height:60px;background:var(--input);border:2px solid var(--accent);border-radius:12px;padding:10px;display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}
  .line.wrong{border-color:var(--bad);animation:shake .35s} .line.right{border-color:var(--ok)}
  .pool{display:flex;flex-wrap:wrap;gap:8px;min-height:52px;margin:8px 0}
  .chip{font-size:20px;padding:9px 14px;border-radius:10px;background:var(--btn);border:2px solid var(--line);color:var(--txt);cursor:pointer;font-weight:600}
  .line .chip{border-color:var(--accent)}
  .words{font-size:23px;line-height:2;margin:10px 0}
  .word{display:inline-block;padding:2px 8px;margin:2px;border-radius:8px;border:2px solid var(--line);cursor:pointer;background:var(--btn)}
  .word.wrong{border-color:var(--bad);animation:shake .35s} .word.picked{border-color:var(--accent);background:var(--bubble)} .word.fixed{border-color:var(--ok);color:var(--ok)}
  .dots{display:flex;gap:5px;flex-wrap:wrap;margin-top:8px}
  .dots i{width:11px;height:11px;border-radius:50%;background:var(--line);display:block}
  .dots i.d{background:var(--ok)}
  .buckets{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin-top:10px}
  .bucket{border:2px dashed var(--line);border-radius:12px;padding:8px;min-height:90px;background:var(--input);cursor:pointer;color:var(--txt);text-align:left;font:inherit}
  .bucket b{display:block;font-size:13px;letter-spacing:.05em;text-transform:uppercase;color:var(--accent2);margin-bottom:6px}
  .bucket .chip{font-size:15px;padding:4px 8px;margin:2px;display:inline-block;cursor:default;border-color:var(--ok)}
  .bucket.wrong{border-color:var(--bad);animation:shake .35s}
  .chip.sel{border-color:var(--accent);background:var(--accent);color:var(--accentTxt)}
  .ov{position:fixed;inset:0;background:rgba(0,0,0,.7);display:none;z-index:20;overflow:auto;padding:16px}
  .ov.show{display:block}
  .ov .panel{max-width:720px;margin:20px auto}
  .rule{background:var(--bubble);border-radius:10px;padding:10px 14px;margin:10px 0}
  .ex{font-style:italic;color:var(--accent2)}
  table.t{border-collapse:collapse;margin:8px 0;font-size:17px} table.t td,table.t th{border:1px solid var(--line);padding:5px 10px;text-align:left}
  .stat{display:inline-block;background:var(--bubble);border-radius:10px;padding:6px 12px;margin:4px}
  .avbig{width:150px;border-radius:50%;overflow:hidden;margin:8px auto;border:4px solid var(--accent)}
  .small{font-size:14px;color:var(--muted)}
  .combo{position:fixed;left:50%;top:38%;transform:translate(-50%,-50%);font-size:54px;font-weight:900;color:#ffd23a;text-shadow:0 0 18px #ff8a2a,0 4px 0 #a04a00;pointer-events:none;z-index:50;animation:cmb 1s ease-out forwards}
  @keyframes cmb{0%{transform:translate(-50%,-50%) scale(.3);opacity:0}25%{transform:translate(-50%,-50%) scale(1.15);opacity:1}100%{transform:translate(-50%,-120%) scale(1);opacity:0}}
  .cf{position:fixed;width:10px;height:14px;top:40%;left:50%;z-index:49;pointer-events:none;border-radius:2px;animation:cf 1.1s ease-out forwards}
  @keyframes cf{to{transform:translate(var(--x),var(--y)) rotate(var(--r));opacity:0}}
  .cbar{display:inline-flex;align-items:center;gap:4px;font-weight:800;color:#ffb03a;font-size:15px}
  .cbar.hot{color:#ff5a2a;text-shadow:0 0 8px #ff8a2a}
  .scene.bump{animation:bump .35s}
  @keyframes bump{50%{transform:scale(1.015)}}
  .tmr{height:8px;border-radius:5px;background:var(--line);overflow:hidden;margin:8px 0}
  .tmr i{display:block;height:100%;background:linear-gradient(90deg,#ff5a2a,#ffd23a);transform-origin:left}
  .hardtag{display:inline-block;background:#ff3a2a;color:#fff;padding:3px 10px;border-radius:20px;font-size:12px;font-weight:800;letter-spacing:.08em}
  .pick{display:grid;gap:10px;margin-top:12px}
  .pick .btn{text-align:left;font-size:18px}
  .buddy{position:fixed;right:12px;bottom:12px;width:84px;height:84px;z-index:30;pointer-events:none}
  .buddy .bav{width:84px;height:84px;border-radius:50%;overflow:hidden;border:3px solid var(--accent);box-shadow:0 6px 18px rgba(0,0,0,.45);background:#fff}
  .buddy.hot .bav{border-color:#ff7a1a;box-shadow:0 0 0 4px rgba(255,122,26,.35),0 0 26px #ff7a1a}
  .buddy.jump{animation:bjump .6s ease-out} .buddy.sad{animation:bsad .5s}
  @keyframes bjump{30%{transform:translateY(-26px) rotate(-8deg)}55%{transform:translateY(0)}70%{transform:translateY(-8px)}}
  @keyframes bsad{20%,60%{transform:translateX(-5px) rotate(-6deg)}40%,80%{transform:translateX(5px) rotate(6deg)}100%{transform:none;filter:none}}
  .buddy .bub{position:absolute;right:70px;bottom:62px;background:#fff;color:#222;font-weight:800;font-size:16px;padding:6px 12px;border-radius:14px 14px 2px 14px;white-space:nowrap;opacity:0;box-shadow:0 4px 12px rgba(0,0,0,.3)}
  .buddy .bub.show{animation:bub 1.5s forwards}
  @keyframes bub{0%{opacity:0;transform:scale(.5)}15%{opacity:1;transform:scale(1.08)}25%{transform:scale(1)}80%{opacity:1}100%{opacity:0}}
  @media(max-width:560px){.buddy{width:60px;height:60px}.buddy .bav{width:60px;height:60px}.buddy .bub{right:50px;bottom:44px;font-size:14px}}
  @media(max-width:560px){.q{font-size:20px}.opts{grid-template-columns:1fr}}`;

  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[<>&]/g, c => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;" })[c]);
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const norm = s => String(s).toLowerCase().replace(/[’‘`´]/g, "'").replace(/[¿¡.!?,;:]+/g, " ").replace(/\s+/g, " ").trim();
  const noAcc = s => s.normalize("NFD").replace(/[̀-ͯ]/g, "").normalize("NFC");
  const asList = a => Array.isArray(a) ? a : [a];
  const cap = (q, w) => /^\s*¿?___/.test(q) ? w.charAt(0).toUpperCase() + w.slice(1) : w;
  const solText = t => t.show || xsol(t) || (t.q ? (t.q.indexOf("___") >= 0 ? t.q.replace(/___/g, "<b>" + cap(t.q, asList(t.a)[0]) + "</b>") : t.q + " → <b>" + asList(t.a)[0] + "</b>") : asList(t.a)[0]);

  let G = null, S = null, LOCK = false, TMR = null;
  const ALL = () => G.stages.flatMap((st, si) => st.tasks.map((t, ti) => si + "-" + ti));
  const task = id => { const [s, t] = id.split("-").map(Number); return G.stages[s].tasks[t]; };
  /* Spielstand: angemeldet → pro Spieler im Gerät (localStorage) + bei „Guardar y salir“ auch auf dem Server
     (dann geht es auf jedem iPad weiter). Ohne Login wie bisher nur in diesem Tab (sessionStorage). */
  function me() { const s = window.E8 && E8.getSession(); return s ? s.nr : null; }
  const LKEY = () => G.key + "@" + me(), MAXDAYS = 21;
  const meta = () => ({ title: G.title.replace(/<[^>]+>/g, ""), icon: G.icon, url: location.pathname.split("/").pop() + location.search, stage: S.stage, stages: G.stages.length, solved: S.solved, total: S.total });
  function save() {
    if (!S) return; S.saved = Date.now(); if (me() && E8.trackOpen) E8.trackOpen(G.id, S.done ? null : statPack()); if (!S.done) S.m = meta(); else delete S.m;
    try { if (me()) localStorage.setItem(LKEY(), JSON.stringify(S)); else sessionStorage.setItem(G.key, JSON.stringify(S)); } catch (e) { }
  }
  function parse(t) { try { const x = JSON.parse(t); return x && x.v === 1 && x.total === ALL().length && (!x.saved || Date.now() - x.saved < MAXDAYS * 864e5) ? x : null; } catch (e) { return null; } }
  function load() {
    let x = null;
    try { x = me() ? parse(localStorage.getItem(LKEY())) : null; if (!x) x = parse(sessionStorage.getItem(G.key)); } catch (e) { }
    if (x) S = x;
  }
  function serverSave() { const se = me() && E8.getSession(); return se && se.state && se.state.saves ? se.state.saves[G.key] : null; }
  function reset() {
    S = null;
    try { sessionStorage.removeItem(G.key); if (me()) localStorage.removeItem(LKEY()); } catch (e) { }
    if (serverSave()) E8.call("delsave", { key: G.key });
  }
  function saveExit() {
    save();
    const box = (t, de) => { $("ovc").innerHTML = `<div class="center"><div style="font-size:54px">💾</div><h2>${t}</h2><div class="de">${de}</div><div class="row c" style="margin-top:14px"><button class="btn primary" id="ovl">← Todos los juegos</button><button class="btn" id="ovx">Seguir jugando</button></div></div>`; $("ov").classList.add("show"); $("ovl").onclick = () => location.href = "./"; $("ovx").onclick = () => $("ov").classList.remove("show"); };
    if (!me()) return box("Guardado en esta pestaña", "Ohne Login bleibt der Spielstand nur, solange dieser Tab offen ist. Melde dich an, dann kannst du später auf jedem Gerät weitermachen.");
    $("ovc").innerHTML = `<div class="center"><div style="font-size:54px">💾</div><h2>Guardando …</h2></div>`; $("ov").classList.add("show");
    E8.call("savegame", { key: G.key, s: JSON.stringify(S), m: meta() }).then(r => {
      if (r.ok) box("¡Partida guardada!", `Parte ${S.stage + 1} de ${G.stages.length}. Mañana sigues aquí – también en otro iPad. In der Lobby findest du das Spiel unter „▶ CONTINUAR“.`);
      else box("Guardado en este aparato", "Kein Internet: Dein Spielstand ist auf diesem Gerät gespeichert. Auf einem anderen Gerät geht er nur weiter, wenn du nochmal online auf 💾 tippst.");
    });
  }

  function newGame() {
    S = { v: 1, nr: me(), stage: 0, phase: "intro", queue: [], solved: 0, total: ALL().length, mistakes: 0, wrong: [], start: Date.now(), end: 0, done: false, data: {}, picks: {}, combo: 0, bestCombo: 0 };
    save();
  }
  function startStage() {
    const st = G.stages[S.stage];
    const ids = st.tasks.map((t, i) => S.stage + "-" + i);
    S.queue = st.shuffle ? shuffle(ids) : ids;
    const pk = st.pick && S.picks && st.pick.opts[S.picks[S.stage]];
    if (pk && pk.first) { const f = pk.first.map(i => S.stage + "-" + i); S.queue = f.concat(S.queue.filter(x => f.indexOf(x) < 0)); }
    S.phase = "play"; save();
  }

  /* ---------- Rahmen ---------- */
  function frame(inner, opts) {
    opts = opts || {};
    return `<div class="top"><a class="back" href="./">← Todos los juegos</a>
      <div class="row">${G.rules ? `<button class="tbtn" id="rulesBtn">📜 ${G.rulesLabel || "La regla"}</button>` : ""}${opts.mistakes ? `<span class="small">Errores: <span id="errc">${S.mistakes}</span></span>` : ""}${S && !S.done && opts.mistakes ? `<button class="tbtn" id="saveBtn" title="Guardar y seguir más tarde – Speichern und später weiterspielen">💾 Guardar y salir</button>` : ""}</div></div>${inner}${buddy()}`;
  }
  function wire() {
    if ($("rulesBtn")) $("rulesBtn").onclick = showRules;
    if ($("saveBtn")) $("saveBtn").onclick = saveExit;
  }
  function showRules() {
    $("ovc").innerHTML = `<span class="tag">${G.rulesLabel || "La regla"}</span>${G.rules}<div class="row c" style="margin-top:12px"><button class="btn primary" id="ovx">¡Vale! – Okay</button></div>`;
    $("ov").classList.add("show"); $("ovx").onclick = () => $("ov").classList.remove("show");
  }

  /* ---------- Bildschirme ---------- */
  function intro() {
    $("app").innerHTML = frame(`<div class="panel center">
      <div style="font-size:60px">${G.icon}</div><span class="tag">${G.topic}</span><h1>${G.title}</h1>
      <div class="avbig">${E8.myAvatar()}</div>
      <div style="text-align:left">${G.intro}</div>
      <div class="row c" style="margin-top:14px"><button class="btn primary" id="go">${G.goLabel || "¡Vamos!"}</button></div>
      <p class="small">${G.time || "ca. 15 minutos"}</p></div>`);
    wire(); $("go").onclick = () => { newGame(); render(); };
  }
  function resume() {
    const pct = Math.round(S.solved / Math.max(1, S.total) * 100);
    $("app").innerHTML = frame(`<div class="panel center"><h1>¡Bienvenido/a otra vez!</h1>
      ${me() ? `<div class="avbig">${E8.myAvatar()}</div><p>Tienes una partida guardada: <b>Parte ${S.stage + 1} de ${G.stages.length}</b> · ${pct} % hecho. <span class="de">– Du hast hier schon angefangen. Mach einfach weiter!</span></p>
      <div class="tmr" style="max-width:420px;margin:8px auto"><i style="width:${pct}%;transform:none"></i></div>` :
      `<p>Alguien ya empezó este juego en este iPad. <span class="de">– Hier hat schon jemand angefangen.</span></p>`}
      <div class="row c"><button class="btn primary" id="c">Continuar – Weiter</button><button class="btn" id="n">${me() ? "Empezar de nuevo – Neu anfangen" : "Soy otro jugador / otra jugadora"}</button></div></div>`);
    wire(); $("c").onclick = render; $("n").onclick = () => { reset(); intro(); };
  }
  function scene() { return G.scene ? `<div class="panel scene">${G.scene(S, G)}</div>` : ""; }
  function render() {
    if (S.done) return finish();
    const st = G.stages[S.stage];
    if (S.phase === "intro" && st.pick && (!S.picks || S.picks[S.stage] === undefined)) {
      $("app").innerHTML = frame(`${scene()}<div class="panel"><span class="tag">${st.label || "Parte " + (S.stage + 1)}</span><h2>${st.title}</h2>${st.pick.intro || ""}
        <div class="q">🤔 ${st.pick.q}</div>${st.pick.qDe ? `<div class="de">${st.pick.qDe}</div>` : ""}<div class="small">Tú decides – es gibt kein Richtig oder Falsch.</div>
        <div class="pick">${st.pick.opts.map((o, i) => `<button class="btn" data-i="${i}">${o.t}</button>`).join("")}</div></div>`, { mistakes: true });
      wire(); document.querySelectorAll(".pick .btn").forEach(b => b.onclick = () => { S.picks = S.picks || {}; S.picks[S.stage] = +b.dataset.i; save(); render(); }); window.scrollTo(0, 0); return;
    }
    if (S.phase === "intro") {
      const pko = st.pick && st.pick.opts[S.picks[S.stage]];
      $("app").innerHTML = frame(`${scene()}<div class="panel"><span class="tag">${st.label || "Parte " + (S.stage + 1)}</span><h2>${st.title}</h2>${pko && pko.intro ? pko.intro : ""}${st.intro || ""}
        <div class="row c" style="margin-top:14px"><button class="btn primary" id="go">${st.go || "¡Adelante!"}</button></div></div>`, { mistakes: true });
      wire(); $("go").onclick = () => { startStage(); render(); }; window.scrollTo(0, 0); return;
    }
    const id = S.queue[0], t = task(id);
    const doneInStage = st.tasks.length - new Set(S.queue).size;
    const dots = `<div class="dots">${st.tasks.map((x, i) => `<i class="${i < doneInStage ? "d" : ""}"></i>`).join("")}</div>`;
    $("app").innerHTML = frame(`${scene()}<div class="panel"><div class="row" style="justify-content:space-between"><span class="tag">${st.label || "Parte " + (S.stage + 1)}</span>${G.hard ? `<span class="hardtag">🔥 MODO DIFÍCIL</span>` : ""}<span class="cbar ${S.combo >= 5 ? "hot" : ""}" id="cbar">${S.combo >= 2 ? "🔥 ×" + S.combo : ""}</span><span class="small">${st.title}</span></div>${dots}${G.hard ? `<div class="tmr"><i id="tmr"></i></div>` : ""}
      ${st.memo ? `<div class="rule" style="font-size:16px">${st.memo}</div>` : ""}<div id="task"></div><div class="fb" id="fb"></div><div class="row c" id="nextrow"></div></div>`, { mistakes: true });
    if (!t.pista && G.autoPista !== false) {
      const h = t.hint && t.hint.indexOf("→") >= 0 ? t.hint.replace(/→(?!.*→)[\s\S]*$/, "→ …") : "";
      t.pista = st.pista || (t.t === "order" ? "Fang mit dem Wort mit großem Anfangsbuchstaben (oder ¿) an. Das Wort mit Punkt bzw. Fragezeichen kommt ans Ende. – Lies den deutschen Satz genau!" : "") || h || "";
      if (st.pista && h && t.t !== "type") t.pista = h;
    }
    wire(); LOCK = false; JUEGO._t = t;
    clearInterval(TMR);
    if (G.hard) { const lim = (t.t === "choice" ? 25 : t.t === "type" ? 40 : 60) * 1000, t0 = Date.now();
      TMR = setInterval(() => { const f = 1 - (Date.now() - t0) / lim; if ($("tmr")) $("tmr").style.transform = `scaleX(${Math.max(0, f)})`; if (f <= 0) { clearInterval(TMR); if (!LOCK) wrong(t, id, "⏱️ ¡Se acabó el tiempo! – Zeit abgelaufen."); } }, 100); }
    T0 = Date.now(); HELPED = 0; HFN = null; stat0();
    ({ choice: rChoice, type: rType, order: rOrder, error: rError, sort: rSort, fixtext: rFixtext, gap: rGap, copy: rCopy })[t.t](t, id);
    if (t.t !== "copy") wireHelp(t, id);
  }
  function head(t) {
    let h = "";
    const q = t.q ? `<div class="q">${t.q.replace(/___/g, '<span class="gap" id="gap">&nbsp;?&nbsp;</span>')}</div>${t.qDe ? `<div class="de">${t.qDe}</div>` : ""}` : "";
    const inBubble = t.who && !t.say;
    if (t.task) h += `<div class="task">${t.task}${t.taskDe ? ` <span class="de" style="font-weight:400">– ${t.taskDe}</span>` : ""}</div>`;
    if (t.who) h += `<div class="who"><div class="face${t.who.av ? " av" : ""}">${t.who.av ? E8.myAvatar() : t.who.face}</div><div><b class="n">${t.who.name}</b>${t.say || ""}${t.sayDe ? `<div class="de">${t.sayDe}</div>` : ""}${inBubble ? q : ""}</div></div>`;
    else if (t.say) h += `<div class="rule">${t.say}${t.sayDe ? `<div class="de">${t.sayDe}</div>` : ""}</div>`;
    if (!inBubble) h += q;
    if (!G.hard && !G.noHelp) h += `<div style="margin-top:8px"><button class="tbtn" id="hbtn"></button><div id="hbox" class="rule" style="display:none;margin-top:6px"></div></div>`;
    return h;
  }

  /* ---------- Avatar-Begleiter: der eigene Avatar spielt mit und reagiert (nur Optik) ---------- */
  function buddy() {
    if (!me() || !S || S.done) return "";
    const c = S.combo || 0;
    return `<div class="buddy ${c >= 5 ? "hot" : ""}" id="buddy"><div class="bav">${E8.myAvatar()}</div><div class="bub" id="bub"></div></div>`;
  }
  const CHEER = ["¡Bien!", "¡Genial!", "¡Sí!", "¡Toma!", "¡Crack!", "¡Olé!"], CHEER5 = ["¡En llamas! 🔥", "¡Imparable!", "¡Qué máquina!"], SAD = ["¡Uy!", "¡Ánimo!", "No pasa nada", "¡La próxima!"];
  function react(ok, c) {
    const b = $("buddy"); if (!b) return;
    b.classList.remove("jump", "sad"); void b.offsetWidth; b.classList.add(ok ? "jump" : "sad"); b.classList.toggle("hot", ok && c >= 5);
    const L = ok ? (c >= 5 ? CHEER5 : CHEER) : SAD;
    $("bub").textContent = L[Math.floor(Math.random() * L.length)]; $("bub").classList.remove("show"); void $("bub").offsetWidth; $("bub").classList.add("show");
  }

  /* ---------- Spielgefühl: Combo + Konfetti (nur Optik) ---------- */
  function juice(c) {
    if ($("cbar")) { $("cbar").textContent = c >= 2 ? "🔥 ×" + c : ""; $("cbar").className = "cbar" + (c >= 5 ? " hot" : ""); }
    const sc = document.querySelector(".scene"); if (sc) { sc.classList.remove("bump"); void sc.offsetWidth; sc.classList.add("bump"); }
    if (c === 3 || c === 5 || c % 5 === 0 && c >= 10) {
      const el = document.createElement("div"); el.className = "combo"; el.textContent = c >= 10 ? `🔥 ×${c} ¡IMPARABLE!` : c >= 5 ? `🔥 ×${c} ¡EN LLAMAS!` : `🔥 ×${c} ¡COMBO!`;
      document.body.appendChild(el); setTimeout(() => el.remove(), 1000); confetti(c >= 5 ? 40 : 22);
    }
  }
  function confetti(n) {
    const C = ["#ffd23a", "#ff4f8b", "#3ab0ff", "#3fd27a", "#ff8a2a", "#a05cf0"];
    for (let i = 0; i < n; i++) { const e = document.createElement("i"); e.className = "cf";
      e.style.cssText = `background:${C[i % 6]};--x:${(Math.random() * 2 - 1) * 46}vw;--y:${(Math.random() * 1.2 - .3) * 50}vh;--r:${Math.random() * 720}deg;left:${45 + Math.random() * 10}%`;
      document.body.appendChild(e); setTimeout(() => e.remove(), 1200); }
  }

  /* ---------- Antwort-Verarbeitung ---------- */
  function right(t, id, msg) {
    if (LOCK) return; LOCK = true;
    clearInterval(TMR);
    statAns(id, true, t); S.queue.shift();
    if (HELPED === 2 && S.queue.length && !(S.re = S.re || {})[id]) { S.re[id] = 1; S.queue.splice(Math.min(3, S.queue.length), 0, id); }
    if (S.queue.indexOf(id) < 0) S.solved++;
    S.combo = (S.combo || 0) + 1; S.bestCombo = Math.max(S.bestCombo || 0, S.combo); juice(S.combo); react(true, S.combo);
    if (G.onSolve) G.onSolve(S, t);
    $("fb").className = "fb good";
    $("fb").innerHTML = (msg || ["¡Correcto! ✔", "¡Muy bien! ⭐", "¡Genial! 🎉", "¡Perfecto! ✔"][Math.floor(Math.random() * 4)]) + (t.after ? `<span class="hint">${t.after}</span>` : "");
    advance(t.after ? 0 : 1100);
  }
  function wrong(t, id, hint) {
    if (LOCK) return; LOCK = true;
    clearInterval(TMR);
    const lost = S.combo || 0; S.combo = 0; if ($("cbar")) $("cbar").textContent = lost >= 3 ? "💨 combo ×" + lost + " perdido" : "";
    statAns(id, false, t);
    S.mistakes++; if (S.wrong.indexOf(id) < 0) S.wrong.push(id); if ($("errc")) $("errc").textContent = S.mistakes; react(false);
    S.queue.shift(); S.queue.splice(Math.min(3, S.queue.length), 0, id);
    save();
    $("fb").className = "fb bad";
    $("fb").innerHTML = `✘ ${hint || t.hint || "No es correcto. – Leider falsch."}${t.solution !== false ? `<span class="sol">✔ ${solText(t)}</span>` : ""}<span class="small">Esta tarea vuelve más tarde. – Die Aufgabe kommt nochmal.</span>`;
    $("nextrow").innerHTML = `<button class="btn primary" id="nx">Vale → Weiter</button>`; $("nx").onclick = render;
    if (G.onMistake) G.onMistake(S);
  }
  function advance(ms) {
    if (!S.queue.length) {
      if (S.stage + 1 < G.stages.length) { S.stage++; S.phase = "intro"; }
      else { S.done = true; S.end = Date.now(); }
    }
    save();
    if (ms) setTimeout(render, ms);
    else { $("nextrow").innerHTML = `<button class="btn primary" id="nx">Siguiente →</button>`; $("nx").onclick = render; }
  }

  /* ---------- Gestufte Hilfe: 1 = Regel (gratis), 2 = halbe Lösung, 3 = Lösung (Aufgabe kommt später nochmal).
     Jede Hilfe ab Stufe 2 kostet beim ersten Mal 1 Münze; die Krone gibt es nur ohne. Im Hard mode keine Hilfe. ---------- */
  const HL = { btn: "Ayuda – Hilfe", check: "Comprobar", slot: "hueco",
    cost: "Las ayudas 2 y 3 cuestan 1 moneda cada una. Con muchas ayudas hay menos estrellas y no hay 👑. – Hilfe 2 und 3 kosten je 1 Münze. Mit vielen Hilfen gibt es weniger Sterne und keine Krone.", free: "Con muchas ayudas hay menos estrellas y no hay 👑. – Mit Hilfe 2 und 3 gibt es keine Krone, mit vielen Hilfen weniger Sterne.",
    again: "Esta tarea vuelve más tarde. ¡Entonces la haces sin ayuda! – Die Aufgabe kommt später nochmal.",
    two: "Solo quedan dos respuestas. – Jetzt bleiben nur noch zwei Möglichkeiten.", mark: "La respuesta está marcada en amarillo. – Die Lösung ist gelb markiert.",
    first: "Empieza así: – So fängt es an:", sol: "La respuesta: – Die Lösung:", half: "La primera mitad ya está bien. ¡Termina la frase! – Die erste Hälfte steht. Mach den Satz fertig!", all: "Así es correcto. Lee la frase y toca «Comprobar». – So ist es richtig. Lies den Satz und prüfe ihn.",
    sort2: "La mitad de las palabras ya está en su caja. – Die Hälfte ist schon einsortiert.", sort3: b => `Solo queda una palabra. Va en: <b>${b}</b> – Nur noch ein Wort.`,
    err2: "El error es una de las dos palabras claras. – Der Fehler ist eins der zwei hellen Wörter.", err3: f => `El error está marcado. Lo correcto es: <b>${f}</b> – Der Fehler ist markiert.`,
    marked: (a, n) => `Marcadas: ${a} de ${n} – Markiert: ${a} von ${n}`, fixok: "¡Has encontrado todos los errores! 🎉",
    fixmiss: (h, n, b) => `${h} de ${n} errores encontrados.${b ? ` ${b > 1 ? b + " palabras marcadas están" : "1 palabra marcada está"} bien: quita la marca.` : ""} <span class="hint">${h} von ${n} Fehlern gefunden.${b ? ` ${b} markierte${b > 1 ? " Wörter sind" : "s Wort ist"} richtig – Markierung wieder wegnehmen.` : ""}</span>`,
    fix2: "He quitado las marcas incorrectas y he marcado un error más. – Falsche Markierungen sind weg, ein weiterer Fehler ist markiert.",
    gapq: w => `¿Dónde va <b>${w}</b>? Toca el hueco. <span class="de" style="font-weight:400">– Wo gehört „${w}“ hin? Tippe die Lücke an.</span>`,
    copy1: 'Mira bien la palabra. <span class="de" style="font-weight:400">– Schau dir das Wort genau an.</span>', copy2: 'Escríbela de memoria. <span class="de" style="font-weight:400">– Schreib es aus dem Kopf.</span>', cover: "Tapar y escribir – Verdecken und schreiben", you: "Tú:", look: "Mira:",
    gen: { choice: "Lee la frase entera con cada respuesta. – Lies den ganzen Satz einmal mit jeder Antwort.", type: "Lee otra vez la frase. ¿Quién hace algo? ¿Singular o plural? – Lies den Satz nochmal: Wer? Einzahl oder Mehrzahl?", error: "Lee palabra por palabra. Mira primero los verbos y las terminaciones. – Lies Wort für Wort. Prüfe zuerst Verben und Endungen.", sort: "Empieza con las palabras fáciles. – Fang mit den leichten Wörtern an.", fixtext: "Lee frase por frase. Mira cada verbo y cada adjetivo. – Geh Satz für Satz durch und prüfe jedes Verb und jedes Adjektiv.", gap: "Lee la frase y para en cada hueco. – Lies den Satz und halte an jeder Lücke kurz an.", copy: "Piensa en la palabra: ¿cómo empieza? ¿Tiene acento? – Stell dir das Wort vor: Wie fängt es an? Hat es einen Akzent?", x: "Lee otra vez la tarea. – Lies die Aufgabe nochmal in Ruhe." } };
  let T0 = 0, HELPED = 0, HFN = null;
  function xsol(t) {
    if (t.t === "copy") return `<b>${t.w}</b> – ${t.de}`;
    if (t.t === "gap") return t.a[0] < 0 ? t.s : gapText(t, t.a[0]);
    if (t.t === "fixtext") return fixParse(t).filter(x => x.fix).map(x => `${x.w} → <b>${x.fix}</b>`).join(" · ");
    return null;
  }
  const plain = h => String(h).replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
  function stat0() { if (!S.st) S.st = { n: 0, f: 0, v: 0, fw: 0, w: [], seen: {} }; S.h = S.h || 0; S.act = S.act || 0; return S.st; }
  /* Für Profilkarte und Lehrkraft-Ansicht: 1. Versuch richtig? Sehr schnell falsch (geraten)? */
  function statAns(id, ok, t, what) {
    const st = stat0(), dt = Date.now() - T0; S.act += Math.min(dt, 120000);
    if (!st.seen[id]) { st.seen[id] = 1; st.n++; if (ok && !HELPED) st.f++; }
    if (!ok) { st.v++; if (dt < 1800) st.fw++; const w = plain(what || solText(t)).slice(0, 90); if (w && st.w.length < 12 && st.w.indexOf(w) < 0) st.w.push(w); }
    T0 = Date.now();
  }
  function statPack() { const st = S && S.st; return st && st.n ? { id: S.start, n: st.n, f: st.f, v: st.v, fw: st.fw, h: S.h || 0, s: Math.round((S.act || 0) / 1000), w: st.w } : null; }
  function slip(t, id, what) { statAns(id, false, t, what); S.mistakes++; if (S.wrong.indexOf(id) < 0) S.wrong.push(id); if ($("errc")) $("errc").textContent = S.mistakes; save(); }
  function wireHelp(t, id) {
    const b = $("hbtn"); if (!b) return;
    const se = E8.getSession(), st = se && se.state, pays = !!(st && st.acc && !(st.stars || {})[G.id]);
    const steps = [() => t.pista || G.rules || HL.gen[t.t] || HL.gen.x]; let sol = -1;
    if (HFN && HFN[2]) steps.push(HFN[2]);
    if (HFN && HFN[3]) { sol = steps.length; steps.push(HFN[3]); }
    let lv = 0;
    const lab = () => { if (lv >= steps.length) b.style.display = "none"; else b.innerHTML = `💡 ${HL.btn} ${lv + 1}/${steps.length}${lv && pays ? " · −1 🪙" : ""}`; };
    lab();
    b.onclick = () => {
      if (LOCK || lv >= steps.length) return;
      const k = lv++; if (k) { stat0(); S.h++; HELPED = k === sol ? 2 : Math.max(HELPED, 1); }
      const txt = steps[k](); $("hbox").style.display = "block";
      $("hbox").insertAdjacentHTML("beforeend", `<div class="hstep">${txt}${k === sol ? `<div class="small">${HL.again}</div>` : ""}</div>`);
      if (k === 0 && steps.length > 1) $("hbox").insertAdjacentHTML("beforeend", `<div class="small" id="hnote">${pays ? HL.cost : HL.free}</div>`); else if ($("hnote")) $("hnote").remove();
      lab(); save();
    };
  }
  /* erste Buchstaben: "la parada" → "l _   p _ _ _ _ _" */
  const skel = a => String(a).split(" ").map(w => { const c = [...w], i = c.findIndex(x => /[\p{L}\d]/u.test(x)); return c.map((x, k) => k <= i || !/[\p{L}\d]/u.test(x) ? x : "_").join(" "); }).join(" &nbsp; ");
  /* richtige Reihenfolge der Wortkarten finden */
  function orderIdx(words, A) {
    const W = words.map(w => norm(w).split(" ").filter(Boolean));
    for (const a of A) { const T = norm(a).split(" ").filter(Boolean), used = [], res = []; let n = 0;
      const go = p => { if (res.length === W.length) return p === T.length; if (++n > 20000) return false;
        for (let i = 0; i < W.length; i++) { if (used[i] || !W[i].every((x, k) => T[p + k] === x)) continue; used[i] = 1; res.push(i); if (go(p + W[i].length)) return true; used[i] = 0; res.pop(); } return false; };
      if (go(0)) return res; }
    return null;
  }

  /* ---------- Neue Aufgabentypen ----------
     fixtext: { text: "Yesterday we {goed|went|Erklärung} home." }  alle falschen Stellen antippen
     gap:     { w: "not", s: "They are sleeping.", a: [2] }  Lücke antippen, in die w gehört (Index = vor dem n-ten Wort); a: [-1] + none: "…" = gehört nirgends hin
     copy:    { w: "la parada", de: "die Haltestelle" }  ansehen, verdecken, schreiben */
  function fixParse(t) {
    const out = []; let pre = "";
    String(t.text).split(/(\{[^}]*\})/).forEach(p => {
      if (!p) return;
      if (p[0] === "{") { const x = p.slice(1, -1).split("|"); out.push({ pre: pre, w: x[0], fix: x[1], why: x[2] || "", post: "" }); pre = ""; return; }
      const glue = p.match(/^[^\s]+/); let r = p;
      if (glue && out.length && out[out.length - 1].fix) { out[out.length - 1].post = glue[0]; r = p.slice(glue[0].length); }
      const tail = r.match(/(?:^|\s)([“"«¿¡(]+)$/); if (tail) { pre = tail[1]; r = r.slice(0, r.length - tail[1].length); }
      r.split(/(\s+)/).forEach(w => { if (/\n/.test(w)) out.push({ br: 1 }); else if (w.trim()) { const m = w.match(/^([^\p{L}\d]*)(.*?)([^\p{L}\d]*)$/u); out.push({ pre: m[1], w: m[2], post: m[3] }); } });
    });
    return out;
  }
  function rFixtext(t, id) {
    const tk = fixParse(t), N = tk.filter(x => x.fix).length, sel = new Set(); let seen = false;
    $("task").innerHTML = head(t) + `<div class="words ftx" id="ftx">${tk.map((x, i) => x.br ? "<br>" : `${x.pre || ""}<span class="${x.w ? "word" : ""}" data-i="${i}">${x.w}</span>${x.post}`).join(" ")}</div><div class="row"><span class="small" id="fcnt"></span><button class="btn primary" id="chk">✔ ${HL.check}</button></div>`;
    const el = i => document.querySelector(`#ftx [data-i="${i}"]`);
    const draw = () => { document.querySelectorAll("#ftx .word").forEach(w => w.classList.toggle("picked", sel.has(+w.dataset.i))); $("fcnt").textContent = HL.marked(sel.size, N); };
    document.querySelectorAll("#ftx .word").forEach(w => w.onclick = () => { if (LOCK) return; const i = +w.dataset.i; sel.has(i) ? sel.delete(i) : sel.add(i); draw(); });
    draw();
    HFN = {
      2: () => { [...sel].forEach(i => { if (!tk[i].fix) sel.delete(i); }); const m = tk.findIndex((x, i) => x.fix && !sel.has(i)); if (m >= 0) sel.add(m); draw(); return HL.fix2; },
      3: () => { tk.forEach((x, i) => { if (x.fix) el(i).style.boxShadow = "0 0 0 3px #ffc83d"; }); return HL.mark; } };
    $("chk").onclick = () => {
      if (LOCK) return;
      const bad = [...sel].filter(i => !tk[i].fix), hit = sel.size - bad.length;
      if (!bad.length && hit === N) {
        tk.forEach((x, i) => { if (x.fix) { el(i).textContent = x.fix; el(i).classList.remove("picked"); el(i).classList.add("fixed"); } });
        t.after = `<ul style="text-align:left;margin:6px 0">${tk.filter(x => x.fix).map(x => `<li><s>${x.w}</s> → <b>${x.fix}</b>${x.why ? ` <span class="de" style="display:inline">– ${x.why}</span>` : ""}</li>`).join("")}</ul>`;
        return right(t, id, HL.fixok);
      }
      const miss = tk.find((x, i) => x.fix && !sel.has(i)); S.combo = 0; react(false);
      slip(t, id, miss ? miss.w + " → " + miss.fix : tk[bad[0]].w + " ✔"); if ($("cbar")) $("cbar").textContent = "";
      $("fb").className = "fb bad"; $("fb").innerHTML = "✘ " + HL.fixmiss(hit, N, bad.length);
    };
  }
  const gapText = (t, i) => { const W = t.s.split(" "), w = `<b>${t.w}</b>`; if (/^[,.;:]$/.test(t.w)) return W.map((x, k) => k === i - 1 ? x + w : x).join(" "); W.splice(i, 0, w); return W.join(" "); };
  function rGap(t, id) {
    const W = t.s.split(" "), sl = i => `<button class="slot" data-i="${i}" aria-label="${HL.slot}">＋</button>`, com = /^[,.;:]$/.test(t.w);
    $("task").innerHTML = head(Object.assign({ task: HL.gapq(t.w) }, t)) + `<div class="words gapl">${com ? "" : sl(0)}${W.map((x, k) => `<span>${x}</span>${com && k === W.length - 1 ? "" : sl(k + 1)}`).join("")}</div>${t.none ? `<button class="btn slot2" data-i="-1">${t.none}</button>` : ""}`;
    const B = [...document.querySelectorAll("#task [data-i]")], ok = b => t.a.indexOf(+b.dataset.i) >= 0;
    B.forEach(b => b.onclick = () => { if (LOCK) return; if (ok(b)) { if (+b.dataset.i >= 0) { b.textContent = t.w; } b.classList.add("ok"); right(t, id); } else { b.classList.add("no"); B.filter(ok).forEach(x => x.classList.add("ok")); wrong(t, id); } });
    HFN = {
      2: () => { const keep = [B.find(ok), shuffle(B.filter(b => !ok(b)))[0]]; B.forEach(b => { if (keep.indexOf(b) < 0) { b.disabled = true; b.style.opacity = .15; } }); return HL.two; },
      3: () => { B.filter(ok).forEach(b => b.style.boxShadow = "0 0 0 3px #ffc83d"); return HL.mark; } };
  }
  function rCopy(t, id) {
    let look = true;
    const clean = s => norm(s).replace(/[()\/]/g, " ").replace(/\s+/g, " ").trim(), A = [clean(t.w), clean(t.w.replace(/\([^)]*\)/g, ""))];
    const draw = () => {
      $("task").innerHTML = look
        ? head(Object.assign({ task: HL.copy1 }, t)) + `<div class="copyw"><div class="cw">${t.w}</div><div class="de">${t.de}</div></div><div class="row c"><button class="btn primary" id="cov">🙈 ${HL.cover}</button></div>`
        : head(Object.assign({ task: HL.copy2 }, t)) + `<div class="copyw"><div class="cw hid">${"•".repeat(Math.min(14, t.w.length))}</div><div class="de" style="font-size:22px">${t.de}</div></div><div class="row"><input class="ty" id="ty" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="…"><button class="btn primary" id="chk">✔</button></div>${typeof accBar === "function" ? accBar() : ""}`;
      if (look) { if ($("hbtn")) $("hbtn").style.display = "none"; $("cov").onclick = () => { look = false; T0 = Date.now(); draw(); }; return; }
      const inp = $("ty"); if (typeof wireAcc === "function") wireAcc(inp); inp.focus();
      HFN = { 2: [...t.w].length > 3 ? () => HL.first + ` <b style="font-size:22px">${skel(t.w)}</b>` : null, 3: () => HL.sol + ` <b style="font-size:22px">${t.w}</b>` };
      if (!t.pista) t.pista = HL.gen.copy; wireHelp(t, id);
      const go = () => { if (LOCK || !inp.value.trim()) return; const g = clean(inp.value);
        if (A.indexOf(g) >= 0) { inp.disabled = true; if (HELPED < 2) (S.fixedWords = S.fixedWords || []).indexOf(t.w) < 0 && (S.wrongWords || []).indexOf(t.w) < 0 && S.fixedWords.push(t.w); return right(t, id); }
        S.wrongWords = S.wrongWords || []; if (S.wrongWords.indexOf(t.w) < 0) S.wrongWords.push(t.w); if (S.fixedWords) S.fixedWords = S.fixedWords.filter(x => x !== t.w);
        const c = [...inp.value.trim()], m = [...t.w]; let k = 0; while (k < m.length && c[k] && c[k].toLowerCase() === m[k].toLowerCase()) k++;
        wrong(t, id, `${HL.you} <s>${esc(inp.value.trim())}</s> · ${HL.look} <b>${m.slice(0, k).join("")}<span style="color:var(--bad);text-decoration:underline">${m.slice(k, k + 2).join("")}</span>${m.slice(k + 2).join("")}</b>`); };
      $("chk").onclick = go; inp.addEventListener("keydown", e => { if (e.key === "Enter") go(); });
    };
    draw();
  }

  /* ---------- Aufgabentypen ---------- */
  function rChoice(t, id) {
    const opts = t.keep ? t.opts.slice() : shuffle(t.opts);
    $("task").innerHTML = head(t) + `<div class="opts">${opts.map(o => `<button class="btn" data-o="${esc(o)}">${o}</button>`).join("")}</div>`;
    { const B = [...document.querySelectorAll(".opts .btn")], ok = b => asList(t.a).indexOf(b.dataset.o) >= 0;
      HFN = { 2: B.length > 2 ? () => { const keep = [B.find(ok), shuffle(B.filter(b => !ok(b)))[0]]; B.forEach(b => { if (keep.indexOf(b) < 0) { b.disabled = true; b.style.opacity = .2; } }); return HL.two; } : null,
        3: () => { B.filter(ok).forEach(b => b.style.boxShadow = "0 0 0 3px #ffc83d"); return HL.mark; } }; }
    document.querySelectorAll(".opts .btn").forEach(b => b.onclick = () => {
      if (LOCK) return;
      const o = b.dataset.o, ok = asList(t.a).indexOf(o) >= 0;
      b.classList.add(ok ? "right" : "wrong");
      if (ok) { if ($("gap")) $("gap").textContent = o; right(t, id); }
      else { document.querySelectorAll(".opts .btn").forEach(x => { if (asList(t.a).indexOf(x.dataset.o) >= 0) x.classList.add("right"); }); wrong(t, id, t.why && t.why[o]); }
    });
  }
  function accBar() { return `<div class="acc">${["á", "é", "í", "ó", "ú", "ñ", "ü", "¿", "¡"].map(c => `<button type="button" data-c="${c}">${c}</button>`).join("")}</div>`; }
  function wireAcc(inp) {
    document.querySelectorAll(".acc button").forEach(b => b.onclick = () => { const p = inp.selectionStart ?? inp.value.length, e = inp.selectionEnd ?? p; inp.value = inp.value.slice(0, p) + b.dataset.c + inp.value.slice(e); inp.focus(); inp.setSelectionRange(p + 1, p + 1); });
  }
  function rType(t, id) {
    $("task").innerHTML = head(t) + `<div class="row" style="margin-top:10px"><input class="ty" id="ty" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="${t.ph || "…"}"><button class="btn primary" id="chk">✔</button></div>${accBar()}`;
    const inp = $("ty"); wireAcc(inp); inp.focus();
    { const a0 = String(asList(t.a)[0]); HFN = { 2: a0.length > 2 ? () => HL.first + ` <b style="font-size:20px">${skel(a0)}</b>` : null, 3: () => HL.sol + ` <b>${a0}</b>` }; }
    const go = () => {
      if (LOCK || !inp.value.trim()) return;
      const g = norm(inp.value), A = asList(t.a).map(norm);
      if (A.indexOf(g) >= 0) { if ($("gap")) $("gap").textContent = inp.value.trim(); inp.disabled = true; return right(t, id); }
      if (A.some(a => noAcc(a) === noAcc(g))) return wrong(t, id, "¡Casi! Ojo con los acentos. – Achte auf die Akzente.");
      const noArt = x => x.replace(/^(el|la|los|las|un|una|unos|unas) /, "");
      if (A.some(a => noArt(a) !== a && noArt(a) === noArt(g))) return wrong(t, id, t.artHint || "¡Casi! Ojo con el artículo. – Achte auf den Artikel (el/la …).");
      const tip = t.tips && Object.keys(t.tips).find(k => norm(k) === g);
      wrong(t, id, tip ? t.tips[tip] : null);
    };
    $("chk").onclick = go; inp.addEventListener("keydown", e => { if (e.key === "Enter") go(); });
  }
  function rOrder(t, id) {
    const pool = shuffle(t.words.map((w, i) => ({ w, i }))), line = [];
    $("task").innerHTML = head(t) + `<div class="line" id="line"></div><div class="pool" id="pool"></div><div class="row"><button class="btn" id="clr">↺ Borrar</button><button class="btn primary" id="chk">✔ Comprobar</button></div>`;
    const draw = () => {
      $("line").innerHTML = line.map((x, k) => `<button class="chip" data-k="${k}">${x.w}</button>`).join("");
      $("pool").innerHTML = pool.map((x, k) => x.used ? "" : `<button class="chip" data-p="${k}">${x.w}</button>`).join("");
      $("line").querySelectorAll(".chip").forEach(b => b.onclick = () => { if (LOCK) return; const x = line.splice(+b.dataset.k, 1)[0]; x.used = false; draw(); });
      $("pool").querySelectorAll(".chip").forEach(b => b.onclick = () => { if (LOCK) return; const x = pool[+b.dataset.p]; x.used = true; line.push(x); draw(); });
    };
    draw();
    { const ix = orderIdx(pool.map(x => x.w), asList(t.a)), put = n => { line.length = 0; pool.forEach(x => x.used = false); ix.slice(0, n).forEach(k => { pool[k].used = true; line.push(pool[k]); }); draw(); };
      HFN = ix ? { 2: () => { put(Math.ceil(ix.length / 2)); return HL.half; }, 3: () => { put(ix.length); return HL.all; } } : { 3: () => HL.sol + " " + solText(t) }; }
    $("clr").onclick = () => { if (LOCK) return; line.length = 0; pool.forEach(x => x.used = false); draw(); };
    $("chk").onclick = () => {
      if (LOCK) return;
      if (line.length < t.words.length) { $("fb").className = "fb bad"; $("fb").textContent = "Usa todas las palabras. – Benutze alle Wörter."; return; }
      const g = norm(line.map(x => x.w).join(" "));
      if (asList(t.a).map(norm).indexOf(g) >= 0) { $("line").classList.add("right"); right(t, id); }
      else { $("line").classList.add("wrong"); wrong(t, id); }
    };
  }
  function rError(t, id) {
    $("task").innerHTML = head(t) + `<div class="words">${t.words.map((w, i) => `<span class="word" data-i="${i}">${w}</span>`).join(" ")}</div><div id="fix"></div>`;
    { const W = [...document.querySelectorAll(".word")];
      HFN = { 2: W.length > 3 ? () => { const o = shuffle(W.filter((w, k) => k !== t.bad))[0]; W.forEach((w, k) => { if (k !== t.bad && w !== o) w.style.opacity = .3; }); return HL.err2; } : null,
        3: () => { W[t.bad].style.boxShadow = "0 0 0 3px #ffc83d"; return HL.err3(t.fix); } }; }
    let missed = false;
    document.querySelectorAll(".word").forEach(w => w.onclick = () => {
      if (LOCK || $("fix").innerHTML) return;
      if (+w.dataset.i !== t.bad) { w.classList.add("wrong"); if (!missed) { missed = true; $("fb").className = "fb bad"; $("fb").textContent = "Esta palabra está bien. Busca otra. – Dieses Wort ist richtig."; } else wrong(t, id); return; }
      w.classList.add("picked"); $("fb").textContent = "";
      $("fix").innerHTML = `<div class="task">¿Qué es correcto? <span class="de" style="font-weight:400">– Was ist richtig?</span></div><div class="opts">${shuffle(t.opts).map(o => `<button class="btn" data-o="${esc(o)}">${o}</button>`).join("")}</div>`;
      document.querySelectorAll("#fix .btn").forEach(b => b.onclick = () => {
        if (LOCK) return;
        if (b.dataset.o === t.fix) { b.classList.add("right"); w.textContent = t.fix; w.classList.add("fixed"); if (missed) wrong(t, id, t.hint); else right(t, id); }
        else { b.classList.add("wrong"); wrong(t, id); }
      });
    });
    t.show = t.show || t.words.map((w, i) => i === t.bad ? t.fix : w).join(" ");
  }

  function rSort(t, id) {
    const left = shuffle(t.items.map((x, i) => ({ w: x[0], b: x[1], i }))), placed = t.buckets.map(() => []);
    let sel = null, miss = false;
    $("task").innerHTML = head(t) + `<div class="small">Toca una palabra y después la caja correcta. – Tippe ein Wort an, dann die richtige Kiste.</div><div class="pool" id="pool"></div><div class="buckets" id="bk"></div>`;
    const draw = () => {
      $("pool").innerHTML = left.map((x, k) => `<button class="chip ${sel === k ? "sel" : ""}" data-k="${k}">${x.w}</button>`).join("");
      $("bk").innerHTML = t.buckets.map((b, j) => `<button class="bucket" data-j="${j}"><b>${b}</b>${placed[j].map(w => `<span class="chip">${w}</span>`).join("")}</button>`).join("");
      $("pool").querySelectorAll(".chip").forEach(c => c.onclick = () => { if (LOCK) return; sel = +c.dataset.k; draw(); });
      $("bk").querySelectorAll(".bucket").forEach(bt => bt.onclick = () => {
        if (LOCK || sel === null) return;
        const x = left[sel], j = +bt.dataset.j;
        if (x.b === j) { placed[j].push(x.w); left.splice(sel, 1); sel = null; $("fb").textContent = ""; draw(); if (!left.length) { if (miss) { $("fb").className = "fb good"; } right(t, id, miss ? "¡Todo ordenado! ✔ (con errores)" : null); } }
        else {
          bt.classList.add("wrong"); setTimeout(() => bt.classList.remove("wrong"), 400);
          miss = true; slip(t, id, x.w + " → " + t.buckets[x.b]);
          $("fb").className = "fb bad"; $("fb").innerHTML = "✘ " + ((t.why && t.why[x.b]) || "Esta caja no es correcta. – Falsche Kiste. Schau auf Geschlecht und Zahl!");
        }
      });
    };
    const put = n => { while (left.length > n) { const x = left.pop(); placed[x.b].push(x.w); } sel = null; draw(); };
    HFN = { 2: t.items.length > 3 ? () => { put(Math.max(1, Math.floor(left.length / 2))); return HL.sort2; } : null, 3: () => { put(1); return HL.sort3(t.buckets[left[0].b]); } };
    draw();
  }

  /* ---------- Ende ---------- */
  function finish() {
    const sec = Math.round((S.end - S.start) / 1000);
    $("app").innerHTML = frame(`${scene()}<div class="panel center">${G.outro}
      <p><span class="stat">Errores: <b>${S.mistakes}</b></span><span class="stat">Tiempo: <b>${Math.floor(sec / 60)} min ${sec % 60} s</b></span><span class="stat">Tareas: <b>${S.total}</b></span>${S.bestCombo >= 3 ? `<span class="stat">Mejor combo: <b>🔥 ×${S.bestCombo}</b></span>` : ""}</p>
      <div id="coinbox" style="margin:12px auto;padding:12px;background:var(--bubble);border-radius:12px;max-width:460px"></div>
      ${S.wrong.length ? `<div style="text-align:left"><b>Repasa esto:</b> <span class="small">– Das solltest du nochmal anschauen:</span><ul>${S.wrong.map(id => `<li>${solText(task(id))}</li>`).join("")}</ul></div>` : `<p>🌟 ¡Sin errores, perfecto!</p>`}
      ${G.noHard || G.hard ? "" : `<div class="rule" style="margin:12px auto;max-width:520px"><b>🔥 ¿Te atreves? – MODO DIFÍCIL</b><br>Escribir en vez de elegir, con tiempo y sin pistas. ¡Corona propia! <div class="de">Eintippen statt Auswählen, mit Zeitlimit und ohne Tipps – mit eigener Krone.</div><div class="row c" style="margin-top:8px"><button class="btn" id="hard">🔥 Jugar en modo difícil</button></div></div>`}
      <div class="row c"><button class="btn primary" id="again">Otra vez / otro jugador</button><button class="btn" onclick="location.href='./'">← Todos los juegos</button></div></div>`);
    wire();
    E8.reportInto("coinbox", G.id, S, save);
    if (serverSave()) E8.call("delsave", { key: G.key });
    $("again").onclick = () => { reset(); if (G.onAgain) return G.onAgain(); intro(); };
    if ($("hard")) $("hard").onclick = () => { location.href = location.pathname + "?modo=dificil"; };
    if (S.mistakes === 0) confetti(60);
  }
  /* Modo difícil: kurze Auswahl-Antworten werden zu Eintipp-Aufgaben, keine Pistas, Zeitlimit */
  function hardify(cfg) {
    cfg.hard = true; cfg.id += "-dificil"; cfg.key += "-dificil"; cfg.autoPista = false;
    cfg.topic = "🔥 Modo difícil · " + cfg.topic;
    cfg.intro = `<div class="rule"><b>🔥 MODO DIFÍCIL</b> – escribes las respuestas, hay tiempo límite y no hay pistas. <div class="de">Du tippst die Antworten selbst, hast ein Zeitlimit und keine Tipps. Die Merk-Box bleibt.</div></div>` + cfg.intro;
    cfg.stages.forEach(st => { st.pista = null; st.tasks = st.tasks.map(t => {
      t = Object.assign({}, t); t.pista = null;
      const a = asList(t.a)[0];
      if (t.t === "choice" && !t.noType && typeof a === "string" && a.length <= 24 && !/[✔✘…→\u{1F300}-\u{1FAFF}]/u.test(a) && (t.q || t.task)) {
        t.t = "type"; t.a = asList(t.a); t.show = t.show || solText(Object.assign({}, t, { t: "choice" }));
        if (!t.task) { t.task = "Escribe la respuesta:"; t.taskDe = "Tippe die Antwort."; }
      }
      return t; }); });
    return cfg;
  }

  window.JUEGO = {
    start(cfg) {
      if (/[?&]modo=dificil/.test(location.search) && !cfg.noHard) cfg = hardify(cfg);
      G = cfg;
      const st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
      document.body.insertAdjacentHTML("beforeend", `<div class="ov" id="ov"><div class="panel" id="ovc"></div></div>`);
      load();
      if (S && me() && S.nr !== me()) { S = null; try { sessionStorage.removeItem(G.key); } catch (e) { } }
      const go = () => {
        if (S && S.done) finish();
        else if (S && (S.solved > 0 || S.stage > 0 || S.mistakes > 0)) resume();
        else { reset(); intro(); }
      };
      const sv = serverSave();
      if (sv && (!S || (S.saved || 0) < sv.t - 1000)) {
        $("app").innerHTML = `<div class="panel center" style="max-width:520px;margin:40px auto">💾 Cargando tu partida … <div class="de">Dein Spielstand wird geladen.</div></div>`;
        E8.call("loadgame", { key: G.key }).then(r => { const x = r.ok && r.s ? parse(r.s) : null; if (x && x.nr === me()) { S = x; save(); } go(); });
      } else go();
    },
    get S() { return S; }, render, esc
  };
})();
