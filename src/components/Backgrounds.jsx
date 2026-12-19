import { useEffect, useRef } from "react";
import { Mycel, Solder } from "./Scenes";

const c = (h, l = 70, a = 1) => `hsl(${h} 95% ${l}% / ${a})`;

/* ---------- Звёзды (общие для всех слайдов) ---------- */
export function Stars({ kick }) {
  const ref = useRef(), sp = useRef(1);
  useEffect(() => { sp.current = 45; }, [kick]); // «прыжок в гиперпространство»
  useEffect(() => {
    const cv = ref.current, x = cv.getContext("2d");
    let W, H, id;
    const rs = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; };
    rs(); addEventListener("resize", rs);
    const s = Array.from({ length: 420 }, () => ({ x: Math.random() * 2 - 1, y: Math.random() * 2 - 1, z: Math.random() }));
    const f = () => {
      sp.current += (1 - sp.current) * 0.04;
      x.fillStyle = "rgba(2,3,10,.4)"; x.fillRect(0, 0, W, H);
      x.strokeStyle = "#cfe8ff";
      const k = W / 4;
      for (const q of s) {
        const z2 = q.z + 0.0009 * sp.current;
        q.z -= 0.0006 * sp.current;
        if (q.z <= 0.02) { q.z = 1; q.x = Math.random() * 2 - 1; q.y = Math.random() * 2 - 1; continue; }
        x.lineWidth = (1 - q.z) * 2.5 + 0.3;
        x.beginPath();
        x.moveTo((q.x / z2) * k + W / 2, (q.y / z2) * k + H / 2);
        x.lineTo((q.x / q.z) * k + W / 2, (q.y / q.z) * k + H / 2);
        x.stroke();
      }
      id = requestAnimationFrame(f);
    };
    f();
    return () => { cancelAnimationFrame(id); removeEventListener("resize", rs); };
  }, []);
  return <canvas ref={ref} className="fixed inset-0" />;
}

/* ---------- Canvas-фоны: сеть частиц и двоичный дождь ---------- */
function Fx({ mode, h }) {
  const ref = useRef();
  useEffect(() => {
    const cv = ref.current, x = cv.getContext("2d");
    let W, H, id;
    const rs = () => { W = cv.width = innerWidth; H = cv.height = innerHeight; };
    rs(); addEventListener("resize", rs);
    const rain = mode === "rain", n = rain ? Math.floor(W / 18) : 70;
    const p = Array.from({ length: n }, (_, k) => ({ x: rain ? k * 18 : Math.random() * W, y: Math.random() * H, v: Math.random() * 1.2 + 0.4 }));
    const f = () => {
      if (rain) {
        x.fillStyle = "rgba(2,3,10,.12)"; x.fillRect(0, 0, W, H);
        x.fillStyle = c(h, 65); x.font = "16px monospace";
        p.forEach((q) => { x.fillText(Math.random() < 0.5 ? "0" : "1", q.x, q.y); q.y = q.y > H ? 0 : q.y + q.v * 10; });
      } else {
        x.clearRect(0, 0, W, H);
        p.forEach((q, k) => {
          q.x = (q.x + q.v * 0.6) % W; q.y = (q.y + Math.sin(k + q.x / 90) * 0.4 + H) % H;
          x.fillStyle = c(h, 75); x.fillRect(q.x, q.y, 3, 3);
          for (let j = k + 1; j < n; j++) {
            const d = Math.hypot(q.x - p[j].x, q.y - p[j].y);
            if (d < 130) { x.strokeStyle = c(h, 70, 1 - d / 130); x.beginPath(); x.moveTo(q.x, q.y); x.lineTo(p[j].x, p[j].y); x.stroke(); }
          }
        });
      }
      id = requestAnimationFrame(f);
    };
    f();
    return () => { cancelAnimationFrame(id); removeEventListener("resize", rs); };
  }, [mode, h]);
  return <canvas ref={ref} className="absolute inset-0" />;
}

/* ---------- CSS / SVG-фоны ---------- */
const Aurora = ({ h }) => (
  <div className="absolute inset-0 overflow-hidden">
    {[0, 1, 2].map((k) => (
      <div key={k} className="absolute h-[40vmax] w-[40vmax] rounded-full opacity-40 blur-3xl"
        style={{ background: c(h + k * 50, 55), left: `${k * 30 - 10}%`, top: `${k * 25 - 10}%`, animation: `drift ${14 + k * 5}s ease-in-out infinite` }} />
    ))}
  </div>
);

const Grid = ({ h }) => (
  <div className="absolute inset-x-[-50%] bottom-0 h-[55%]"
    style={{ transform: "perspective(500px) rotateX(62deg)", transformOrigin: "bottom", backgroundSize: "64px 64px", animation: "grid 1.2s linear infinite",
      backgroundImage: `linear-gradient(${c(h, 60, 0.5)} 2px,transparent 2px),linear-gradient(90deg,${c(h, 60, 0.5)} 2px,transparent 2px)`,
      maskImage: "linear-gradient(transparent,black 60%)", WebkitMaskImage: "linear-gradient(transparent,black 60%)" }} />
);

const Rings = ({ h }) => (
  <div className="absolute inset-0 grid place-items-center">
    {[28, 44, 62, 84].map((s, k) => (
      <div key={k} className="absolute rounded-full border"
        style={{ width: `${s}vmin`, height: `${s}vmin`, borderColor: c(h, 70, 0.25), animation: `spin ${20 + k * 12}s linear infinite ${k % 2 ? "reverse" : ""}` }}>
        <i className="absolute -top-1 left-1/2 h-2 w-2 rounded-full" style={{ background: c(h, 75), boxShadow: `0 0 12px ${c(h)}` }} />
      </div>
    ))}
  </div>
);

const Sun = ({ h }) => (
  <div className="absolute left-1/2 top-[62%] h-[70vmin] w-[70vmin] -translate-x-1/2 rounded-full"
    style={{ background: `radial-gradient(circle at 40% 35%,${c(h, 75)},${c(h + 30, 45)} 55%,transparent 72%)`, opacity: 0.55, animation: "pulse2 6s ease-in-out infinite" }} />
);

// Дорожки печатной платы с бегущими импульсами
const TR = ["M0 20H30L40 30H60", "M100 15H70L60 25V45", "M0 60H20L30 70H55L65 80H100", "M30 100V80L40 70", "M100 50H80L70 60V75", "M10 0V25L20 35", "M60 0V30", "M90 100V85L80 75"];
const Pcb = ({ h }) => (
  <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full opacity-70">
    {TR.map((d, k) => (
      <g key={k} fill="none" strokeLinejoin="round">
        <path d={d} stroke={c(h, 40, 0.5)} strokeWidth="2" vectorEffect="non-scaling-stroke" />
        <path d={d} pathLength="100" stroke={c(h, 75)} strokeWidth="3" strokeDasharray="8 92" vectorEffect="non-scaling-stroke"
          style={{ animation: `dashrun ${3 + (k % 3)}s linear ${k * 0.4}s infinite`, filter: `drop-shadow(0 0 4px ${c(h)})` }} />
      </g>
    ))}
  </svg>
);

// Кристалл процессора
const Chip = ({ h }) => (
  <div className="absolute inset-0 grid place-items-center">
    <div className="relative size-[62vmin] rounded-xl border-2 p-[5vmin]" style={{ borderColor: c(h, 65, 0.5), background: c(h, 12, 0.6), boxShadow: `0 0 60px ${c(h, 55, 0.3)}` }}>
      {[["inset-x-[8%] -top-[2.4vmin] h-[2.4vmin]", 90], ["inset-x-[8%] -bottom-[2.4vmin] h-[2.4vmin]", 90], ["inset-y-[8%] -left-[2.4vmin] w-[2.4vmin]", 0], ["inset-y-[8%] -right-[2.4vmin] w-[2.4vmin]", 0]].map(([p, a], k) => (
        <i key={k} className={`absolute ${p}`} style={{ backgroundImage: `repeating-linear-gradient(${a}deg,${c(h, 70, 0.6)} 0 4px,transparent 4px 16px)` }} />
      ))}
      <div className="grid h-full grid-cols-8 gap-[.6vmin]">
        {Array.from({ length: 64 }, (_, k) => <i key={k} className="rounded-sm" style={{ background: c(h, 60), animation: `blink 3s ease-in-out ${((k * 37) % 30) / 10}s infinite` }} />)}
      </div>
    </div>
  </div>
);

// Вентиляторы охлаждения
const Fan = ({ cls, d, h }) => (
  <svg viewBox="0 0 100 100" className={`absolute ${cls}`} style={{ animation: `spin ${d}s linear infinite`, filter: `drop-shadow(0 0 10px ${c(h, 60)})` }}>
    <circle cx="50" cy="50" r="48" fill="none" stroke={c(h, 70, 0.5)} strokeWidth="2" />
    {Array.from({ length: 7 }, (_, k) => <ellipse key={k} cx="50" cy="26" rx="8" ry="22" fill={c(h, 60, 0.35)} transform={`rotate(${(k * 360) / 7} 50 50)`} />)}
    <circle cx="50" cy="50" r="9" fill={c(h, 75)} />
  </svg>
);
const Fans = ({ h }) => (
  <div className="absolute inset-0 overflow-hidden opacity-70">
    <Fan h={h} d={1.1} cls="-left-[8vmin] top-[8%] size-[46vmin]" />
    <Fan h={h} d={1.6} cls="-right-[10vmin] bottom-[4%] size-[56vmin]" />
    <Fan h={h} d={0.8} cls="left-[40%] -bottom-[12vmin] size-[34vmin]" />
  </div>
);

// Кардиограмма
const P = "M0 25H25L30 25L35 5L41 45L47 25H65L70 18L75 25H100";
const Ecg = ({ h }) => (
  <div className="absolute inset-0 overflow-hidden">
    <svg viewBox="0 0 200 50" preserveAspectRatio="none" className="absolute left-0 top-1/2 h-48 w-[200%] -translate-y-1/2"
      style={{ animation: "scrollx 5s linear infinite", filter: `drop-shadow(0 0 8px ${c(h)})` }}>
      {[0, 100].map((t) => <path key={t} d={P} transform={`translate(${t})`} fill="none" stroke={c(h, 70)} strokeWidth="2" vectorEffect="non-scaling-stroke" />)}
    </svg>
  </div>
);

// Радар
const Radar = ({ h }) => (
  <div className="absolute inset-0 grid place-items-center">
    <div className="relative size-[min(82vmin,90vw)] rounded-full border"
      style={{ borderColor: c(h, 70, 0.4), background: `repeating-radial-gradient(circle,transparent 0 9.5vmin,${c(h, 60, 0.25)} 9.5vmin 9.7vmin)` }}>
      <div className="absolute inset-0 rounded-full" style={{ background: `conic-gradient(from 0deg,${c(h, 60, 0.55)},transparent 25%)`, animation: "spin 4s linear infinite" }} />
      {[[30, 25], [66, 60], [44, 76], [72, 30]].map(([x, y], k) => (
        <i key={k} className="absolute size-2.5 rounded-full" style={{ left: `${x}%`, top: `${y}%`, background: c(h, 78), boxShadow: `0 0 12px ${c(h)}`, animation: `blink 4s ${k}s infinite` }} />
      ))}
    </div>
  </div>
);

// Нейросеть
const NL = [3, 5, 5, 2];
const Neural = ({ h }) => {
  const N = NL.map((n, l) => Array.from({ length: n }, (_, i) => [20 + l * 40, ((i + 1) * 90) / (n + 1)]));
  return (
    <svg viewBox="0 0 160 90" className="absolute inset-0 h-full w-full opacity-80">
      {N.slice(0, -1).flatMap((a, l) => a.flatMap(([x1, y1], i) => N[l + 1].map(([x2, y2], j) => (
        <line key={`${l}${i}${j}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke={c(h, 70, 0.5)} strokeWidth=".3" strokeDasharray="1.5 2" style={{ animation: "dash 2s linear infinite" }} />
      ))))}
      {N.flat().map(([x, y], k) => <circle key={k} cx={x} cy={y} r="1.6" fill={c(h, 75)} style={{ animation: `tw 2.5s ${(k % 7) * 0.4}s infinite` }} />)}
    </svg>
  );
};

// Планета с кольцом и спутником
const Space = ({ h }) => (
  <div className="absolute right-[6%] top-[14%] size-[34vmin]">
    <div className="absolute inset-0 rounded-full" style={{ background: `radial-gradient(circle at 30% 30%,${c(h, 75)},${c(h + 40, 30)} 60%,#000 100%)`, boxShadow: `0 0 60px ${c(h, 50, 0.5)}` }} />
    <div className="absolute -inset-x-[40%] top-1/2 h-[30%] -translate-y-1/2 -rotate-[20deg] rounded-[50%] border-4" style={{ borderColor: c(h, 80, 0.4) }} />
    <div className="absolute -inset-[30%]" style={{ animation: "spin 12s linear infinite" }}><i className="absolute left-1/2 top-0 size-4 rounded-full bg-white/80" /></div>
  </div>
);

const BG = {
  aurora: Aurora, mycel: Mycel, grid: Grid, rings: Rings, sun: Sun, solder: Solder, pcb: Pcb, chip: Chip, fans: Fans, ecg: Ecg, radar: Radar, neural: Neural, space: Space,
  net: (p) => <Fx mode="net" {...p} />,
  rain: (p) => <Fx mode="rain" {...p} />,
};
export const Bg = ({ kind, h }) => { const B = BG[kind]; return B ? <B h={h} /> : null; };
