import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Stars } from "./components/Backgrounds";
import Slide from "./components/Slide";
import { slides } from "./slides";
import { E, pick, variantsOf } from "./transitions";

export default function App() {
  const [[i, dir], set] = useState([0, 1]);
  const lock = useRef(false);
  const last = slides.length - 1;
  const clamp = (n) => Math.max(0, Math.min(last, n));
  const go = (n) => set(([p]) => { const m = clamp(n); return [m, m >= p ? 1 : -1]; });
  const step = (d) => set(([p]) => [clamp(p + d), d]);

  useEffect(() => {
    const onKey = (e) => {
      if (["ArrowDown", "PageDown", " "].includes(e.key)) { e.preventDefault(); step(1); }
      else if (["ArrowUp", "PageUp"].includes(e.key)) { e.preventDefault(); step(-1); }
      else if (e.key === "Home") go(0);
      else if (e.key === "End") go(last);
    };
    const onWheel = (e) => {
      if (lock.current || Math.abs(e.deltaY) < 20) return;
      lock.current = true; step(e.deltaY > 0 ? 1 : -1);
      setTimeout(() => (lock.current = false), 1000);
    };
    let y0 = 0;
    const onStart = (e) => (y0 = e.touches[0].clientY);
    const onEnd = (e) => { const dy = y0 - e.changedTouches[0].clientY; if (Math.abs(dy) > 50) step(dy > 0 ? 1 : -1); };
    addEventListener("keydown", onKey);
    addEventListener("wheel", onWheel, { passive: true });
    addEventListener("touchstart", onStart);
    addEventListener("touchend", onEnd);
    return () => {
      removeEventListener("keydown", onKey); removeEventListener("wheel", onWheel);
      removeEventListener("touchstart", onStart); removeEventListener("touchend", onEnd);
    };
  }, []);

  const s = slides[i];
  const en = pick(i, s.en);
  const variants = useMemo(() => variantsOf(en), [en]);
  const hue = (l, o = 0) => `hsl(${s.h + o} 100% ${l}%)`;

  return (
    <div className="relative h-dvh overflow-hidden bg-[#02030a] text-white">
      <Stars kick={i} />
      <AnimatePresence custom={dir}>
        <motion.div key={i} custom={dir} variants={variants} initial="in" animate="on" exit="out"
          transition={{ duration: 0.9, ease: E }}
          style={{ "--h": s.h, transformPerspective: 1200 }}
          className={`absolute inset-0 ${s.mono ? "mono" : ""}`}>
          <Slide s={s} k={i} go={go} />
        </motion.div>
      </AnimatePresence>

      {/* Луч справа: заполняется вниз, точки по пути загораются */}
      <nav className="fixed right-4 top-1/2 z-10 flex h-[72vh] -translate-y-1/2 flex-col items-center justify-between" aria-label="Слайды">
        <div className="absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2 bg-white/15" />
        <motion.div className="absolute left-1/2 top-0 w-[3px] -translate-x-1/2 rounded-full"
          animate={{ height: `${(i / last) * 100}%` }} transition={{ duration: 0.9, ease: E }}
          style={{ background: `linear-gradient(${hue(80)},${hue(65, 60)})`, boxShadow: `0 0 14px ${hue(70)}` }}>
          <span className="absolute -bottom-1.5 left-1/2 size-3 -translate-x-1/2 animate-pulse rounded-full bg-white" style={{ boxShadow: `0 0 16px 4px ${hue(70)}` }} />
        </motion.div>
        {slides.map((_, k) => (
          <button key={k} onClick={() => go(k)} aria-label={`Слайд ${k + 1}`} className="relative size-2.5 rounded-full transition-colors duration-500"
            style={k <= i ? { background: hue(78), boxShadow: `0 0 8px ${hue(70)}` } : { background: "#2b3350" }} />
        ))}
      </nav>
      <div className="fixed bottom-4 left-5 z-10 text-sm text-white/50">{i + 1} / {slides.length}</div>
    </div>
  );
}
