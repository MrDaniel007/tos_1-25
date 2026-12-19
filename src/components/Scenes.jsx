/* Живые сценки (SVG + SMIL-анимация) и фоны-сцены: паяльник и сеть-мицелий */
const c = (h, l = 70, a = 1) => `hsl(${h} 95% ${l}% / ${a})`;
const A = (attr, values, dur, extra = {}) => <animate attributeName={attr} values={values} dur={dur} repeatCount="indefinite" {...extra} />;

const pt = (r, k) => [60 + r * Math.cos((k * Math.PI) / 4), 50 + r * Math.sin((k * Math.PI) / 4)];
const R8 = [...Array(8).keys()];

export const SCENES = {
  charger: () => (<>
    <rect x="6" y="40" width="24" height="26" rx="5" fill="#e6ecf8" />
    <rect x="2" y="46" width="5" height="3" fill="#9fb0cf" /><rect x="2" y="57" width="5" height="3" fill="#9fb0cf" />
    <path d="M30 53 C54 53 46 82 72 82" stroke="#cfd8ea" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    <rect x="70" y="16" width="38" height="72" rx="8" fill="#1d2a4d" />
    <rect x="74" y="22" width="30" height="58" rx="4" fill="#0a1226" />
    <rect x="79" y="62" width="20" height="10" rx="2" fill="#3de68f">{A("width", "3;20;20;3", "3.5s", { keyTimes: "0;.6;.9;1" })}</rect>
    <path d="M92 28 L84 44 H91 L87 56 L99 39 H92 Z" fill="#ffd84a">{A("opacity", ".3;1;.3", "1.2s")}</path>
  </>),
  car: () => (<>
    <defs><linearGradient id="bm" x1="0" x2="1"><stop offset="0" stopColor="#fff4b8" stopOpacity=".85" /><stop offset="1" stopColor="#fff4b8" stopOpacity="0" /></linearGradient></defs>
    <rect x="0" y="86" width="120" height="1.5" fill="#2a3556" />
    {[0, 30, 60, 90, 120].map((x) => <rect key={x} x={x} y="92" width="14" height="2" fill="#4b5b8a">{A("x", `${x};${x - 30}`, ".8s")}</rect>)}
    <path d="M100 62 L134 46 L134 82 Z" fill="url(#bm)">{A("opacity", ".55;1;.55", "1.6s")}</path>
    <path d="M12 76 L16 60 Q28 48 52 48 Q72 48 82 60 L100 64 Q106 66 106 76 Z" fill="#35d0ff" />
    <path d="M28 60 Q36 52 50 52 V62 H28Z M56 52 Q70 52 78 61 H56Z" fill="#0b1a36" />
    <circle cx="101" cy="66" r="3.2" fill="#fff8c8" />
    {[32, 86].map((x) => (
      <g key={x}><circle cx={x} cy="77" r="9" fill="#0b1226" />
        <g><circle cx={x} cy="77" r="4" fill="#8fa6d4" /><line x1={x - 4} y1="77" x2={x + 4} y2="77" stroke="#0b1226" strokeWidth="1.2" />
          <animateTransform attributeName="transform" type="rotate" from={`0 ${x} 77`} to={`360 ${x} 77`} dur=".7s" repeatCount="indefinite" /></g></g>
    ))}
  </>),
  rocket: () => (<>
    {[0, 1, 2, 3].map((k) => (
      <circle key={k} cx={60 + (k % 2 ? 6 : -6)} cy="76" r="4" fill="#cfd8ea" opacity="0">
        {A("cy", "76;100", "2s", { begin: `${k * 0.5}s` })}{A("r", "4;13", "2s", { begin: `${k * 0.5}s` })}{A("opacity", "0;.5;0", "2s", { begin: `${k * 0.5}s` })}
      </circle>
    ))}
    <g>
      <animateTransform attributeName="transform" type="translate" values="0 0;.8 -1.5;-.8 0;0 0" dur=".35s" repeatCount="indefinite" />
      <ellipse cx="60" cy="74" rx="7" ry="12" fill="#ff8a2e">{A("ry", "9;16;9", ".25s")}</ellipse>
      <ellipse cx="60" cy="72" rx="3.5" ry="8" fill="#fff1a8" />
      <path d="M60 6 C73 20 75 42 71 66 H49 C45 42 47 20 60 6Z" fill="#eaf0ff" />
      <path d="M49 54 L36 72 L49 67Z M71 54 L84 72 L71 67Z" fill="#ff4d6d" />
      <circle cx="60" cy="32" r="6.5" fill="#35d0ff" />
    </g>
  </>),
  bank: () => (<>
    <path d="M60 12 L102 34 H18 Z" fill="#7aa2ff" />
    {[28, 46, 64, 82].map((x) => <rect key={x} x={x} y="38" width="10" height="34" fill="#cddaff" />)}
    <rect x="14" y="72" width="92" height="9" rx="2" fill="#7aa2ff" />
    {[10, 60, 108].map((x, k) => (
      <g key={k}><circle cx={x} cy="70" r="7" fill="#ffd84a" /><text x={x} y="74" textAnchor="middle" fontSize="10" fontWeight="700" fill="#7a5a00">$</text>
        <animateTransform attributeName="transform" type="translate" values="0 0;0 -50" dur="3s" begin={`${k}s`} repeatCount="indefinite" />
        {A("opacity", "0;1;0", "3s", { begin: `${k}s` })}</g>
    ))}
  </>),
  home: () => (<>
    {[0, 1, 2].map((k) => <path key={k} d={`M${48 - k * 6} ${30 - k * 7} Q60 ${20 - k * 10} ${72 + k * 6} ${30 - k * 7}`} fill="none" stroke="#7df" strokeWidth="2" strokeLinecap="round" opacity="0">{A("opacity", "0;1;0", "2s", { begin: `${k * 0.35}s` })}</path>)}
    <path d="M60 40 L102 64 H18Z" fill="#ff9a62" />
    <rect x="26" y="64" width="68" height="30" fill="#ffd9bf" />
    {[34, 70].map((x, k) => <rect key={x} x={x} y="70" width="16" height="12" fill="#ffe46b">{A("opacity", "1;.35;1", `${2.4 + k}s`)}</rect>)}
    <rect x="56" y="74" width="8" height="20" fill="#b86a3b" />
  </>),
  sat: () => (<>
    <circle cx="60" cy="150" r="75" fill="#1c4fd8" opacity=".55" />
    <g>
      <animateTransform attributeName="transform" type="translate" values="-4 2;4 -2;-4 2" dur="6s" repeatCount="indefinite" />
      <rect x="12" y="30" width="32" height="14" fill="#3a6bff" /><rect x="76" y="30" width="32" height="14" fill="#3a6bff" />
      <rect x="46" y="24" width="28" height="26" rx="4" fill="#d6deef" /><circle cx="60" cy="37" r="5" fill="#35d0ff" />
      {[0, 1, 2].map((k) => <path key={k} d={`M${50 - k * 6} ${58 + k * 7} Q60 ${70 + k * 8} ${70 + k * 6} ${58 + k * 7}`} fill="none" stroke="#7df" strokeWidth="2" strokeLinecap="round" opacity="0">{A("opacity", "0;1;0", "2s", { begin: `${k * 0.35}s` })}</path>)}
    </g>
  </>),
  pc: () => (<>
    <defs><linearGradient id="scr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#35d0ff" /><stop offset="1" stopColor="#7a5cff" /></linearGradient></defs>
    <rect x="8" y="14" width="66" height="46" rx="5" fill="#1d2a4d" /><rect x="12" y="18" width="58" height="36" rx="2" fill="url(#scr)" />
    <rect x="36" y="60" width="10" height="10" fill="#1d2a4d" /><rect x="26" y="70" width="30" height="4" rx="2" fill="#1d2a4d" />
    {[0, 1, 2].map((k) => <rect key={k} x="18" y={24 + k * 9} width="20" height="3" rx="1.5" fill="#fff" opacity=".85">{A("width", `6;${20 + k * 8};6`, `${2 + k * 0.7}s`)}</rect>)}
    <rect x="82" y="12" width="30" height="64" rx="4" fill="#1d2a4d" />
    <g transform="translate(97 36)"><circle r="11" fill="#0a1226" />
      <g>{[0, 1, 2, 3].map((k) => <ellipse key={k} cy="-5" rx="2.6" ry="5" fill="#35d0ff" transform={`rotate(${k * 90})`} />)}
        <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur=".8s" repeatCount="indefinite" /></g></g>
    <circle cx="97" cy="62" r="2" fill="#3de68f">{A("opacity", "1;.2;1", "1.4s")}</circle>
  </>),
  web: () => (
    <g style={{ color: "hsl(var(--h) 95% 72%)" }} stroke="currentColor" fill="none" strokeWidth=".8">
      {R8.map((k) => <line key={k} x1="60" y1="50" x2={pt(44, k)[0]} y2={pt(44, k)[1]} opacity=".6" />)}
      {[10, 20, 30, 40].map((r) => <polygon key={r} points={R8.map((k) => pt(r, k).join(",")).join(" ")} opacity=".6" />)}
      {[10, 20, 30, 40].flatMap((r) => R8.map((k) => <circle key={`${r}${k}`} cx={pt(r, k)[0]} cy={pt(r, k)[1]} r="1.4" fill="currentColor" stroke="none">{A("opacity", ".2;1;.2", "2.4s", { begin: `${((r + k * 7) % 12) / 10}s` })}</circle>))}
      <circle r="2.4" fill="#fff" stroke="none"><animateMotion dur="4s" repeatCount="indefinite" path={`M60 50 L${pt(40, 1).join(" ")} L60 50 L${pt(40, 5).join(" ")} L60 50 L${pt(40, 3).join(" ")} L60 50`} /></circle>
    </g>
  ),
  code: () => (<>
    <rect x="6" y="10" width="108" height="78" rx="7" fill="#0a1226" />
    {["#ff5f57", "#ffbd2e", "#28c840"].map((f, k) => <circle key={k} cx={16 + k * 8} cy="19" r="2.4" fill={f} />)}
    {[[16, 30, 40, "#35d0ff"], [24, 40, 56, "#ffd84a"], [24, 50, 34, "#7dffb0"], [24, 60, 48, "#ff8ad1"], [16, 70, 26, "#35d0ff"]].map(([x, y, w, f], k) => (
      <rect key={k} x={x} y={y} height="4" rx="2" fill={f}>{A("width", `0;${w};${w}`, "4s", { keyTimes: "0;.5;1", begin: `${k * 0.5}s` })}</rect>
    ))}
    <rect x="16" y="78" width="5" height="6" fill="#fff">{A("opacity", "1;0;1", ".9s")}</rect>
  </>),
};

export const Scene = ({ k }) => <svg viewBox="0 0 120 100" className="h-auto w-full" aria-hidden="true">{SCENES[k]()}</svg>;

/* ---------- Паяльник: сам опускается к плате, паяет, дымит, искрит и поднимается ---------- */
export const Solder = ({ h }) => (
  <svg viewBox="0 0 400 200" className="pointer-events-none absolute bottom-0 right-0 w-full max-w-[900px]" aria-hidden="true">
    <defs>
      <filter id="bl"><feGaussianBlur stdDeviation="3" /></filter>
      <linearGradient id="mt" x1="0" x2="1"><stop offset="0" stopColor="#9aa3b5" /><stop offset=".5" stopColor="#eef1f7" /><stop offset="1" stopColor="#8b94a8" /></linearGradient>
    </defs>
    <rect x="0" y="168" width="400" height="32" fill={c(h, 14)} />
    <path d="M0 186H110L122 176H230M280 168V186H400" fill="none" stroke={c(h, 45, 0.6)} strokeWidth="2" />
    <rect x="40" y="154" width="48" height="16" rx="2" fill="#10131c" />
    {[0, 1, 2, 3, 4, 5].map((k) => <rect key={k} x={44 + k * 7.5} y="170" width="3" height="4" fill="#d9b44a" />)}
    {[200, 240, 320, 360, 280].map((x) => <circle key={x} cx={x} cy="168" r="4.5" fill="#d9b44a" />)}
    <ellipse cx="280" cy="167" rx="6" ry="3" fill="url(#mt)" />
    <circle cx="280" cy="166" r="12" fill="#ff8a3d" filter="url(#bl)" opacity="0">{A("opacity", "0;0;.7;.7;0;0", "6s", { keyTimes: "0;.25;.32;.68;.75;1" })}</circle>
    <path d="M338 84 L284 160" stroke="#d3d9e6" strokeWidth="2.4" strokeLinecap="round" opacity="0">{A("opacity", "0;0;1;1;0;0", "6s", { keyTimes: "0;.3;.36;.62;.68;1" })}</path>
    {[0, 1, 2, 3].map((k) => (
      <circle key={k} cx={280 + (k % 2 ? 5 : -5)} cy="160" r="3" fill="#fff" opacity="0" filter="url(#bl)">
        {A("cy", "160;96", "3s", { begin: `${k * 0.75}s` })}{A("r", "3;11", "3s", { begin: `${k * 0.75}s` })}{A("opacity", "0;.35;0", "3s", { begin: `${k * 0.75}s` })}
      </circle>
    ))}
    {[[7, -7], [-7, -6], [2, -9]].map(([dx, dy], k) => (
      <line key={k} x1="280" y1="164" x2={280 + dx} y2={164 + dy} stroke="#ffd27a" strokeWidth="1.6" strokeLinecap="round" opacity="0">
        {A("opacity", "0;0;1;0;1;0;0", "6s", { keyTimes: "0;.3;.34;.4;.5;.56;1", begin: `${k * 0.12}s` })}
      </line>
    ))}
    <g transform="translate(280 166)">
      <g>
        <animateTransform attributeName="transform" type="translate" values="46 -64;0 0;0 0;46 -64" keyTimes="0;.25;.7;1" dur="6s" repeatCount="indefinite" />
        <g transform="rotate(35)">
          <path d="M-2.5 -12 L0 0 L2.5 -12Z" fill="#ffb066" />
          <rect x="-4" y="-52" width="8" height="42" fill="#aeb6c6" />
          <rect x="-6.5" y="-58" width="13" height="7" rx="1.5" fill="#5a6172" />
          <rect x="-9" y="-112" width="18" height="56" rx="9" fill="#1f2a44" />
          <rect x="-9" y="-96" width="18" height="5" fill={c(h, 60)} />
        </g>
        <circle r="5" fill="#ff8a3d" filter="url(#bl)">{A("opacity", ".55;1;.55", "1s")}</circle>
      </g>
    </g>
  </svg>
);

/* ---------- Сеть-мицелий: дата-центры, телефоны, спутники, светящиеся связи ---------- */
const DC = [[22, 22], [60, 14], [98, 22], [38, 62], [84, 64]];
const PH = [[8, 44, 0], [10, 78, 3], [60, 88, 4], [72, 40, 1], [110, 46, 2], [112, 80, 4], [32, 42, 0]];
const MESH = [[0, 1], [1, 2], [0, 3], [3, 4], [1, 4], [2, 4], [1, 3]];
const curve = ([x1, y1], [x2, y2], b) => `M${x1} ${y1}Q${(x1 + x2) / 2 + (y2 - y1) * b} ${(y1 + y2) / 2 - (x2 - x1) * b} ${x2} ${y2}`;

export const Mycel = ({ h }) => {
  const links = [...MESH.map(([a, b]) => [DC[a], DC[b]]), ...PH.map(([x, y, d]) => [[x, y], DC[d]])];
  return (
    <div className="pointer-events-none absolute inset-0">
      <svg viewBox="0 0 120 100" className="absolute inset-0 h-full w-full" style={{ filter: `drop-shadow(0 0 3px ${c(h, 60)})` }} aria-hidden="true">
        {links.map(([a, b], k) => {
          const d = curve(a, b, k % 2 ? 0.18 : -0.18);
          return (
            <g key={k} fill="none">
              <path d={d} stroke={c(h, 55, 0.35)} strokeWidth=".35" />
              <path d={d} pathLength="100" stroke={c(h, 82)} strokeWidth=".7" strokeDasharray="5 95" style={{ animation: `dashrun ${3 + (k % 4)}s linear ${k * 0.3}s infinite` }} />
            </g>
          );
        })}
        {DC.map(([x, y], k) => (
          <g key={k} transform={`translate(${x - 4} ${y - 5})`}>
            <circle cx="4" cy="5" r="9" fill={c(h, 60, 0.15)} style={{ animation: `tw 3s ${k * 0.5}s infinite` }} />
            {[0, 1, 2].map((r) => <rect key={r} y={r * 3.4} width="8" height="2.8" rx=".6" fill={c(h, 72)} />)}
          </g>
        ))}
        {PH.map(([x, y], k) => <rect key={k} x={x - 1.6} y={y - 3} width="3.2" height="6" rx=".8" fill={c(h, 82)} style={{ animation: `tw 2.6s ${k * 0.4}s infinite` }} />)}
        {[["M4 12Q60 -6 116 12", 16], ["M4 94Q60 72 116 94", 22]].map(([d, t], k) => (
          <g key={k}>
            <path d={d} fill="none" stroke={c(h, 70, 0.2)} strokeWidth=".3" strokeDasharray="1 1.5" />
            <g>
              <rect x="-2.5" y="-1.5" width="5" height="3" rx=".6" fill="#dfe8ff" />
              <rect x="-7" y="-.8" width="4" height="1.6" fill={c(h, 60)} /><rect x="2.5" y="-.8" width="4" height="1.6" fill={c(h, 60)} />
              <animateMotion dur={`${t}s`} repeatCount="indefinite" path={d} />
            </g>
          </g>
        ))}
      </svg>
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at center,rgba(2,3,10,.7),transparent 62%)" }} />
    </div>
  );
};
