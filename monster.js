/* Fehler-Monster: sieht mit jeder Stufe bedrohlicher aus (Comic-Stil, nicht gruselig).
   Stufen nach Anzahl Wörter in der Fehler-Kiste: 0 · 6 · 16 · 31 · 51 (wie monster() in index.html und boss.html).
   MONSTER.svg(n) = Bosskampf (viewBox 200×200), MONSTER.cover(n) = Lobby-Karte (220×140). */
(function () {
  const STEPS = [0, 6, 16, 31, 51];
  const stage = n => { let s = 0; STEPS.forEach((t, i) => { if (n >= t) s = i; }); return s; };
  const PAL = [
    { body: "#9be87a", edge: "#4fa83a", light: "#d4f8c0", mouth: "#2a1a20" },
    { body: "#6fd04e", edge: "#3a8a2a", light: "#b8f0a0", mouth: "#2a1020" },
    { body: "#4aa83a", edge: "#2a6a22", light: "#7cd85a", mouth: "#3a0a14" },
    { body: "#2f7a3a", edge: "#173f1e", light: "#4aa85a", mouth: "#4a0010" },
    { body: "#3a2456", edge: "#1a0a2a", light: "#6a3c9a", mouth: "#5a0018" }
  ];
  const BODY = "M30 180 Q20 110 60 80 Q100 40 140 80 Q180 110 170 180 Z";
  const BODY2 = "M26 180 Q22 116 60 88 Q100 54 140 88 Q178 116 174 180 Z";

  function svg(n, uid) {
    const s = stage(n || 0), P = PAL[s], id = "mo" + (uid || Math.floor(Math.random() * 1e6));
    let back = "", front = "", defs = "";
    // Hintergrund ab Stufe 4 (MEGA): roter Himmel
    if (s === 4) {
      defs += `<radialGradient id="${id}sky" cx=".5" cy=".7" r=".7"><stop offset="0" stop-color="#ff3a2a" stop-opacity=".55"/><stop offset="1" stop-color="#ff3a2a" stop-opacity="0"/></radialGradient>`;
      back += `<rect x="0" y="0" width="200" height="200" fill="url(#${id}sky)"><animate attributeName="opacity" values=".6;1;.6" dur="1.4s" repeatCount="indefinite"/></rect>`;
      // Blitz-Aura
      back += `<g stroke="#c58aff" stroke-width="3" fill="none" stroke-linejoin="round"><path d="M22 70 L34 92 L24 96 L38 120"><animate attributeName="opacity" values="0;1;0;0" dur="1.1s" repeatCount="indefinite"/></path><path d="M178 66 L166 90 L176 94 L162 118"><animate attributeName="opacity" values="0;0;1;0" dur="1.3s" repeatCount="indefinite"/></path></g>`;
    }
    // Rückenstacheln ab Stufe 3
    if (s >= 3) {
      const sp = s === 4 ? "#ff3a6a" : "#c8e05a";
      back += `<g fill="${sp}" stroke="${P.edge}" stroke-width="2" stroke-linejoin="round"><path d="M36 128 L18 112 L42 112 Z"/><path d="M46 96 L30 74 L58 86 Z"/><path d="M154 96 L170 74 L142 86 Z"/><path d="M164 128 L182 112 L158 112 Z"/></g>`;
    }
    // Hörner ab Stufe 3, Stachelkrone bei MEGA
    if (s === 3) back += `<g fill="#f2e6c8" stroke="#8a6a3a" stroke-width="2"><path d="M70 74 Q56 50 64 34 Q72 54 84 66 Z"/><path d="M130 74 Q144 50 136 34 Q128 54 116 66 Z"/></g>`;
    if (s === 4) back += `<g fill="#1a0a2a" stroke="#ff3a6a" stroke-width="2" stroke-linejoin="round"><path d="M64 74 L52 30 L78 64 Z"/><path d="M84 62 L84 18 L98 58 Z"/><path d="M116 62 L116 18 L102 58 Z"/><path d="M136 74 L148 30 L122 64 Z"/></g>`;

    // Körper (wabbelt; MEGA wackelt zusätzlich)
    let body = `<path d="${BODY}" fill="${P.body}" stroke="${P.edge}" stroke-width="4"><animate attributeName="d" values="${BODY};${BODY2};${BODY}" dur="${s >= 3 ? 1.4 : 2}s" repeatCount="indefinite"/></path>`;
    body += `<ellipse cx="70" cy="86" rx="14" ry="8" fill="${P.light}" opacity=".7"/>`;
    if (s >= 2) body += `<g fill="${P.edge}" opacity=".45"><circle cx="54" cy="150" r="6"/><circle cx="146" cy="146" r="5"/><circle cx="132" cy="168" r="4"/><circle cx="66" cy="170" r="3.5"/></g>`;

    // Augen
    let eyes = "";
    if (s <= 1) {
      eyes = `<ellipse cx="78" cy="118" rx="${s === 0 ? 17 : 15}" ry="${s === 0 ? 16 : 13}" fill="#fff"/><ellipse cx="122" cy="118" rx="${s === 0 ? 17 : 15}" ry="${s === 0 ? 16 : 13}" fill="#fff"/>` +
        `<circle cx="80" cy="121" r="${s === 0 ? 9 : 7}" fill="#1a1020"/><circle cx="120" cy="121" r="${s === 0 ? 9 : 7}" fill="#1a1020"/><circle cx="83" cy="117" r="3" fill="#fff"/><circle cx="123" cy="117" r="3" fill="#fff"/>`;
      if (s === 1) eyes += `<path d="M62 102 L94 108 M138 102 L106 108" stroke="${P.edge}" stroke-width="5" stroke-linecap="round"/>`;
    } else {
      const iris = s >= 3 ? "#ff2a2a" : "#ffd23a";
      if (s >= 3) defs += `<filter id="${id}gl" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="3"/></filter>`;
      eyes = (s >= 3 ? `<g filter="url(#${id}gl)"><ellipse cx="78" cy="120" rx="13" ry="8" fill="${iris}"/><ellipse cx="122" cy="120" rx="13" ry="8" fill="${iris}"/></g>` : "") +
        `<path d="M64 114 Q78 110 92 118 Q80 128 66 124 Z" fill="${s >= 3 ? "#ffe0a0" : "#fff"}"/><path d="M136 114 Q122 110 108 118 Q120 128 134 124 Z" fill="${s >= 3 ? "#ffe0a0" : "#fff"}"/>` +
        `<ellipse cx="80" cy="119" rx="4.5" ry="5" fill="${s >= 3 ? iris : "#1a1020"}"/><ellipse cx="120" cy="119" rx="4.5" ry="5" fill="${s >= 3 ? iris : "#1a1020"}"/>` +
        `<path d="M58 100 L96 114 M142 100 L104 114" stroke="${s === 4 ? "#0a0010" : P.edge}" stroke-width="7" stroke-linecap="round"/>`;
      if (s >= 3) eyes = `<g>${eyes}<animate attributeName="opacity" values="1;.85;1" dur="1s" repeatCount="indefinite"/></g>`;
    }

    // Mund
    let mouth = "";
    if (s === 0) mouth = `<path d="M86 150 Q100 162 114 150" stroke="${P.mouth}" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="62" cy="142" rx="8" ry="5" fill="#ff9ab0" opacity=".6"/><ellipse cx="138" cy="142" rx="8" ry="5" fill="#ff9ab0" opacity=".6"/>`;
    if (s === 1) mouth = `<path d="M80 146 Q100 164 122 144 Q100 154 80 146 Z" fill="${P.mouth}"/><path d="M92 150 L95 157 L98 151 Z M104 151 L107 157 L110 150 Z" fill="#fff"/>`;
    if (s >= 2) {
      const w = s === 2 ? 30 : s === 3 ? 36 : 42, x0 = 100 - w, x1 = 100 + w, top = 140, bot = s === 2 ? 168 : 174;
      const teeth = [], m = s === 2 ? 6 : 8;
      for (let i = 0; i < m; i++) { const x = x0 + 6 + i * ((x1 - x0 - 12) / (m - 1)); teeth.push(`M${x - 5} ${top + 2} L${x} ${top + 13} L${x + 5} ${top + 2} Z`); }
      const low = [];
      for (let i = 0; i < m - 1; i++) { const x = x0 + 12 + i * ((x1 - x0 - 24) / (m - 2)); low.push(`M${x - 4} ${bot - 2} L${x} ${bot - 11} L${x + 4} ${bot - 2} Z`); }
      mouth = `<path d="M${x0} ${top} Q100 ${top - 6} ${x1} ${top} Q${x1 - 4} ${bot} 100 ${bot + 4} Q${x0 + 4} ${bot} ${x0} ${top} Z" fill="${P.mouth}"/>` +
        `<path d="M${x0 + 18} ${bot - 4} Q100 ${bot - 14} ${x1 - 18} ${bot - 4} Q100 ${bot + 2} ${x0 + 18} ${bot - 4} Z" fill="#c83a5a"/>` +
        `<path d="${teeth.join(" ")} ${low.join(" ")}" fill="#fffbe8" stroke="#c8b890" stroke-width=".8"/>`;
      // Sabber
      mouth += `<path d="M${x1 - 10} ${bot - 2} Q${x1 - 8} ${bot + 14} ${x1 - 12} ${bot + 18} Q${x1 - 16} ${bot + 12} ${x1 - 14} ${bot - 2} Z" fill="#c8f0ff" opacity=".85"><animate attributeName="d" values="M${x1 - 10} ${bot - 2} Q${x1 - 8} ${bot + 6} ${x1 - 12} ${bot + 8} Q${x1 - 16} ${bot + 4} ${x1 - 14} ${bot - 2} Z;M${x1 - 10} ${bot - 2} Q${x1 - 8} ${bot + 16} ${x1 - 12} ${bot + 22} Q${x1 - 16} ${bot + 14} ${x1 - 14} ${bot - 2} Z;M${x1 - 10} ${bot - 2} Q${x1 - 8} ${bot + 6} ${x1 - 12} ${bot + 8} Q${x1 - 16} ${bot + 4} ${x1 - 14} ${bot - 2} Z" dur="2.4s" repeatCount="indefinite"/></path>`;
    }

    // Boden: Risse ab Stufe 3
    let ground = `<path d="M50 180 Q48 192 54 196 Q60 192 58 180" fill="${P.body}"/>`;
    if (s >= 3) ground += `<path d="M14 196 L40 186 L52 194 L70 184 M186 196 L162 186 L150 194 L132 186" stroke="${s === 4 ? "#ff3a6a" : "#5a3a1a"}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    // Baby: kleines schwebendes Herz
    if (s === 0) front += `<path d="M150 60 C150 54 158 52 160 58 C162 52 170 54 170 60 C170 66 160 72 160 74 C160 72 150 66 150 60 Z" fill="#ff7aa8"><animateTransform attributeName="transform" type="translate" values="0 0;0 -12;0 0" dur="2.4s" repeatCount="indefinite"/></path>`;

    let all = back + `<g>${body}${eyes}${mouth}${ground}${front}</g>`;
    if (s === 4) all = back + `<g><animateTransform attributeName="transform" type="translate" values="0 0;-2 1;2 -1;-1 0;0 0" dur=".5s" repeatCount="indefinite"/>${body}${eyes}${mouth}${ground}</g>`;
    return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"><defs>${defs}</defs>${all}</svg>`;
  }

  function cover(n, label) {
    const s = stage(n || 0);
    const bg = [["#1d4a2a", "#3fae5a"], ["#1d3a2a", "#3a9a4a"], ["#1a2a1a", "#2a6a2a"], ["#2a0a0a", "#5a1a1a"], ["#14051e", "#5a0a2a"]][s];
    const inner = svg(n, "c" + s).replace(/^<svg[^>]*>/, "").replace(/<\/svg>$/, "");
    return `<svg viewBox="0 0 220 140" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="mcbg${s}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${bg[0]}"/><stop offset="1" stop-color="${bg[1]}"/></linearGradient></defs><rect width="220" height="140" rx="10" fill="url(#mcbg${s})"/>` +
      `<g transform="translate(${110 - 70 * (.75 + s * .07)} ${140 - 140 * (.75 + s * .07)}) scale(${(.75 + s * .07) * .7})">${inner}</g>` +
      (label ? `<text x="12" y="24" font-family="Arial Black,Arial" font-size="13" fill="#fff" opacity=".9">${label}</text>` : "") + `</svg>`;
  }

  window.MONSTER = { stage: stage, svg: svg, cover: cover, STEPS: STEPS };
})();
