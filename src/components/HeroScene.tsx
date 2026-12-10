// Illustrated hill-country road. Tea rows are generated with a seeded PRNG so server and client markup match.
function teaRows() {
  let s = 7;
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const out: { x: number; y: number }[] = [];
  for (let r = 0; r < 5; r++)
    for (let k = 0; k < 16; k++) {
      const x = 40 + k * 56 + (r % 2) * 28 + rnd() * 8;
      const y = 250 + r * 11 + Math.sin(x / 120) * 6;
      if (x < 900) out.push({ x: Math.round(x), y: Math.round(y) });
    }
  return out;
}

export function HeroScene() {
  const rows = teaRows();
  return (
    <svg className="scene" viewBox="0 0 1400 380" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Illustrated hill-country road with a tuk-tuk, a car and a bus">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffb81c" /><stop offset="1" stopColor="#ffd36b" /></linearGradient>
        <linearGradient id="seaG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1a8b94" /><stop offset="1" stopColor="#0e6f78" /></linearGradient>
        <g id="palm">
          <path d="M0 0 C4 -40 2 -80 8 -120" stroke="#5a2a14" strokeWidth="7" fill="none" />
          <g fill="#1f6b3a">
            <path d="M8 -120 q-40 -6 -62 18 q30 -26 62 -14z" /><path d="M8 -120 q40 -8 64 14 q-32 -22 -64 -10z" />
            <path d="M8 -120 q-14 -34 -48 -40 q34 16 46 44z" /><path d="M8 -120 q18 -34 52 -36 q-34 14 -50 40z" />
          </g>
        </g>
        <g id="tea"><ellipse cx="0" cy="0" rx="22" ry="9" fill="#2e7d47" /><ellipse cx="0" cy="-3" rx="18" ry="5" fill="#4a9e5e" /></g>
      </defs>
      <rect width="1400" height="380" fill="url(#sky)" />
      <circle cx="1120" cy="120" r="62" fill="#fff1c4" />
      <path d="M0 210 Q180 120 360 190 T720 170 T1080 150 T1400 180 V380 H0Z" fill="#8a6f9e" opacity=".45" />
      <path d="M0 240 Q240 160 470 230 T950 210 T1400 230 V380 H0Z" fill="#3f8f55" />
      {rows.map((p, i) => <use key={i} href="#tea" x={p.x} y={p.y} />)}
      <path d="M900 262 Q1150 240 1400 256 V300 H900Z" fill="url(#seaG)" />
      <path d="M0 300 Q350 270 700 290 T1400 286 V380 H0Z" fill="#2f6e3f" />
      <path d="M-20 330 Q400 300 760 322 T1420 312 L1420 360 Q1000 352 760 362 T-20 372Z" fill="#433036" />
      <path d="M-20 349 Q400 322 760 342 T1420 334" stroke="#ffd36b" strokeWidth="3" strokeDasharray="26 22" fill="none" />
      <use href="#palm" x="140" y="318" /><use href="#palm" x="1260" y="300" /><use href="#palm" x="1320" y="308" />
      <g transform="translate(520 300)"><rect width="190" height="46" rx="10" fill="#8d153a" /><rect x="12" y="8" width="150" height="16" rx="3" fill="#ffe3ea" /><rect y="34" width="190" height="6" fill="#5c0d26" /><circle cx="36" cy="48" r="10" fill="#1b1214" /><circle cx="154" cy="48" r="10" fill="#1b1214" /></g>
      <g transform="translate(800 318)"><path d="M0 26 L14 6 Q20 0 30 0 H76 Q88 0 96 10 L110 26 V36 H0Z" fill="#fff" /><path d="M22 8 H50 V22 H14Z M56 8 H80 L92 22 H56Z" fill="#9fd6db" /><circle cx="24" cy="38" r="9" fill="#1b1214" /><circle cx="88" cy="38" r="9" fill="#1b1214" /></g>
      <g className="tuk"><g transform="translate(0 318)"><path d="M0 34 V14 Q0 0 18 0 H56 Q70 0 72 14 L78 34Z" fill="#0e6f78" /><path d="M10 8 H38 V22 H6Z" fill="#cfeef0" /><path d="M58 4 L70 22 H46 V4Z" fill="#cfeef0" /><circle cx="14" cy="38" r="8" fill="#1b1214" /><circle cx="66" cy="38" r="8" fill="#1b1214" /></g></g>
    </svg>
  );
}
