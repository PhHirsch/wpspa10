/* Skills der Profilkarte (card.html) und der Lehrkraft-Ansicht (lehrer.html). Neues Spiel? Hier seine id beim passenden Skill
   eintragen und Link + Name unter GAMES ergänzen. re = Muster für ids, die auch ohne Eintrag zählen. of = so viele Spiele geben den vollen Bonus. */
window.SKILLS = [
  {k:"VOC", s:"VOCAB.", n:"Vocabulario", de:"Vokabeln", ids:["daily", "arcade-pong"], re:/^(boss-|copy-|daily$|review$)/, of:8},
  {k:"VERBOS", s:"VERBOS", n:"Verbos y reflexivos", de:"Verben und reflexive Verben", ids:["conjugador", "reflexivos", "arcade-snake", "arcade-tor"]},
  {k:"GUSTAR", s:"GUSTAR", n:"gustar · encantar", de:"gustar und encantar", ids:["gustar", "encantar"]},
  {k:"GERUNDIO", s:"GERUNDIO", n:"estar + gerundio", de:"Verlaufsform", ids:["gerundio"]},
  {k:"LO/LA", s:"LO/LA", n:"ir a · lo / la", de:"ir a und Objektpronomen", ids:["ir-a-lo"]},
  {k:"COMPARAR", s:"COMPARAR", n:"Comparativo · hay que", de:"Vergleiche, hay que", ids:["comparativo", "hay-que"]},
  {k:"ERRATAS", s:"ERRATAS", n:"Encontrar errores", de:"Fehler finden", ids:["erratas-u3"]},
  {k:"JEFES", s:"JEFES", n:"Jefes finales", de:"Endgegner", ids:["jefe-u1", "jefe-u2", "jefe-u3", "jefe-u9"]}
];
window.GAMES = {
  "arcade-snake": ["arcade.html?g=snake", "Verb-Snake"],
  "arcade-pong": ["arcade.html?g=pong", "Vocabu-Pong"],
  "arcade-tor": ["arcade.html?g=tor", "Penaltis"],
  "gerundio": ["en-directo.html", "¡En directo! La casa del finde"],
  "gustar": ["fiesta-pandilla.html", "La fiesta de la pandilla"],
  "reflexivos": ["dia-repite.html", "El día que se repite"],
  "encantar": ["clubmatch.html", "ClubMatch"],
  "ir-a-lo": ["misterio-camino.html", "El misterio del Camino"],
  "comparativo": ["galicia-concurso.html", "¡Galicia contra el mundo!"],
  "hay-que": ["masterchef.html", "MasterChef Junior"],
  "daily": ["boss.html?id=daily", "Jefe del día"],
  "review": ["boss.html?id=review", "El Monstruo de los Errores"],
  "adviento": ["adviento.html", "Calendario de Adviento"],
  "conjugador": ["conjugador.html", "El Conjugador"],
  "telenovela": ["telenovela.html", "Los secretos de la pandilla"],
  "soon": ["", "Próximamente"],
  "jefe-u1": ["jefe-final.html?u=1", "El Rey del Aburrimiento"],
  "jefe-u2": ["jefe-final.html?u=2", "La Máquina del Estrés"],
  "jefe-u3": ["jefe-final.html?u=3", "La Meiga de la Niebla"],
  "jefe-u9": ["jefe-final.html?u=9", "El Chef Gruñón"],
  "erratas-u3": ["erratas.html", "El Duende de las Erratas"]
};
/* Werte: 40–99. Trefferquote (beste der letzten 3 Runden je Spiel) zählt am meisten, dazu ein Bonus für viele verschiedene Spiele.
   Gesamtwert: Durchschnitt aller Skills, noch nicht gespielte zählen 40. */
window.SKILL = (function () {
  const hit = (sk, g) => sk.ids.indexOf(g) >= 0 || (sk.re && sk.re.test(g));
  function calc(acc) {
    const list = SKILLS.map(sk => {
      const G = Object.keys(acc).filter(g => acc[g] !== null && hit(sk, g)), of = sk.of || sk.ids.length || 1;
      const o = { k: sk.k, s: sk.s, n: sk.n, de: sk.de, played: G.length, of: of, acc: null, v: null, train: null };
      const low = G.slice().sort((a, b) => acc[a] - acc[b])[0], open = sk.ids.find(g => G.indexOf(g) < 0 && GAMES[g]);
      const t = low && acc[low] < .85 && GAMES[low] ? low : open || (GAMES[low] ? low : null) || sk.ids.find(g => GAMES[g]);
      if (t) o.train = GAMES[t];
      if (G.length) { o.acc = G.reduce((a, g) => a + acc[g], 0) / G.length; const a = Math.max(0, Math.min(1, (o.acc - .4) / .6)); o.v = Math.round(40 + 40 * a + 19 * Math.min(1, G.length / of)); }
      return o;
    });
    const got = list.filter(x => x.v !== null);
    return { list: list, all: got.length ? Math.round(list.reduce((a, x) => a + (x.v === null ? 40 : x.v), 0) / list.length) : null };
  }
  /* Neue Code.gs liefert state.acc = {spiel: [jetzt, Stand Montag]}, sonst aus den Sternen schätzen */
  function fromState(s) {
    const now = {}, old = {};
    if (s.acc) Object.keys(s.acc).forEach(g => { now[g] = s.acc[g][0]; old[g] = s.acc[g][1]; });
    else Object.keys(s.stars || {}).forEach(g => { const b = g.replace(/-(hard|dificil)$/, ""); now[b] = Math.max(now[b] || 0, [0.4, 0.6, 0.8, 0.95][s.stars[g]] || .4); });
    return { now: now, old: old, dated: !!s.acc };
  }
  return { calc: calc, fromState: fromState, of: g => { const b = String(g).replace(/-(hard|dificil)$/, ""); return SKILLS.find(sk => hit(sk, b)); }, tier: v => v === null || v < 60 ? 0 : v < 80 ? 1 : 2 };
})();
