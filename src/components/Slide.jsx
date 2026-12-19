import { createContext, Fragment, useContext, useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { QRCodeSVG } from "qrcode.react";
import { Bg } from "./Backgrounds";
import { Scene } from "./Scenes";
import { itemFor, wrap } from "../transitions";
import { GITHUB_URL } from "../config";

const V = createContext(null); // варианты появления элементов текущего слайда
const CS = { glass: "k-orb", neon: "k-glow", solid: "k-blob", outline: "k-line" }; // стили карточек — без рамок

// Печать кода по буквам (для «живых» примеров)
function useType(text, ms) {
  const [n, setN] = useState(0);
  useEffect(() => {
    setN(0);
    const t = setInterval(() => setN((v) => (v < text.length ? v + 1 : v)), ms);
    return () => clearInterval(t);
  }, [text, ms]);
  return [text.slice(0, n), n >= text.length];
}
const Cursor = () => <span className="animate-pulse">▌</span>;

/* ---------- Мини-видео 1: было → стало ---------- */
const CODE = `.card {\n  background: #0f2a4a;\n  border-radius: 20px;\n  color: #7df;\n  box-shadow: 0 0 30px #0cf;\n}`;
function Demo() {
  const item = useContext(V), [code, done] = useType(CODE, 55);
  return (
    <div className="mt-8 flex flex-wrap items-center justify-center gap-6 md:gap-8">
      <motion.pre variants={item} className="mono term acc min-h-[12rem] w-full max-w-80 text-sm">{code}<Cursor /></motion.pre>
      <motion.div variants={item} className="w-full max-w-72 p-6 text-left transition-all duration-1000"
        style={done ? { background: "#0f2a4a", borderRadius: 20, color: "#7df", boxShadow: "0 0 30px #0cf" } : { background: "#fff", color: "#000", borderRadius: 0 }}>
        <h3 className="text-lg">Мой сайт</h3>
        <p className="mt-2 text-sm">Просто текст про мою профессию.</p>
        <button className="mt-4 px-4 py-2 transition-all duration-1000" style={done ? { background: "#0cf", color: "#012", borderRadius: 999 } : { background: "#ddd" }}>Нажми</button>
      </motion.div>
    </div>
  );
}

/* ---------- Мини-видео 2: React / Python / Flutter ---------- */
const LANGS = [
  { n: "React", c: `function Hello() {\n  return <h1>Привет, мир!</h1>;\n}`, o: <h1 className="text-2xl font-bold">Привет, мир!</h1> },
  { n: "Python", c: `def hello():\n    return "Привет, сервер!"\n\nprint(hello())`, o: <code className="mono">&gt; Привет, сервер!</code> },
  { n: "Flutter", c: `Center(\n  child: Text("Привет, телефон!"),\n)`, o: <span className="text-xl">📱 Привет, телефон!</span> },
];
function Langs() {
  const item = useContext(V), [k, setK] = useState(0), l = LANGS[k];
  const [code, done] = useType(l.c, 45);
  useEffect(() => {
    if (!done) return;
    const t = setTimeout(() => setK((v) => (v + 1) % LANGS.length), 2500);
    return () => clearTimeout(t);
  }, [done]);
  return (
    <div className="mt-8 flex flex-wrap items-stretch justify-center gap-6">
      <motion.div variants={item} className="w-full max-w-[22rem]">
        <div className="mb-3 flex justify-center gap-2">
          {LANGS.map((x, j) => (
            <button key={j} onClick={() => setK(j)} className={`rounded-full px-4 py-1 text-sm ${j === k ? "text-slate-900" : "bg-white/10"}`}
              style={j === k ? { background: "hsl(var(--h) 90% 72%)" } : undefined}>{x.n}</button>
          ))}
        </div>
        <pre className="mono term acc min-h-[10rem] text-sm">{code}<Cursor /></pre>
      </motion.div>
      <motion.div variants={item} className="term grid w-full max-w-72 place-items-center text-center">{done ? l.o : <span className="opacity-40">…</span>}</motion.div>
    </div>
  );
}

/* ---------- Карточка и слайд ---------- */
const Card = ({ it: [ic, t, d], cs, style }) => (
  <motion.div variants={useContext(V)} style={style} className={`k ${cs} w-[41vw] max-w-64 md:w-64`}>
    <div className="ic">{ic}</div>
    <h3 className="mt-3 text-sm font-medium md:text-lg">{t}</h3>
    {d && <p className="mt-1 text-xs opacity-80 md:mt-2 md:text-base">{d}</p>}
  </motion.div>
);

export default function Slide({ s, k, go }) {
  const item = useMemo(() => itemFor(k), [k]);
  const L = s.L || "cards", cs = CS[s.cs || "glass"], it = s.items || [];
  const hero = L === "hero", left = L === "list";
  return (
    <V.Provider value={item}>
      {s.video && <video src={s.video} autoPlay muted loop playsInline className="absolute inset-0 h-full w-full object-cover opacity-40" />}
      <Bg kind={s.bg} h={s.h} />
      <section className="absolute inset-0 flex overflow-y-auto px-6 md:px-24">
        <motion.div variants={wrap} initial="hide" animate="show"
          className={`m-auto w-full max-w-6xl py-8 [text-shadow:0_2px_16px_#000a] ${left ? "max-w-4xl text-left" : "text-center"}`}>
          <motion.h1 variants={item} className={`grad font-bold leading-tight ${hero ? "text-4xl md:text-7xl" : "text-2xl md:text-5xl"}`}>{s.t}</motion.h1>
          {s.sub && <motion.p variants={item} className="mx-auto mt-6 max-w-3xl text-lg text-sky-100/80 md:text-2xl">{s.sub}</motion.p>}
          {s.x && <motion.p variants={item} className={`mt-6 max-w-3xl text-[15px] leading-relaxed text-sky-100/90 md:text-xl ${left ? "" : "mx-auto"}`}>{s.x}</motion.p>}

          {L === "cards" && (
            <div className="mt-8 flex flex-wrap items-stretch justify-center gap-3 md:mt-10 md:gap-4">
              {it.map((x, j) => (
                <Fragment key={j}>
                  {j > 0 && s.sep && <motion.span variants={item} className="acc self-center text-3xl font-bold md:text-5xl">{s.sep}</motion.span>}
                  <Card it={x} cs={cs} />
                </Fragment>
              ))}
            </div>
          )}

          {L === "flow" && (
            <div className="mt-10 flex flex-col items-center md:flex-row md:justify-center">
              {it.map((x, j) => (
                <Fragment key={j}>
                  {j > 0 && <div className="ln"><b /><b /><b /></div>}
                  <Card it={x} cs={cs} />
                </Fragment>
              ))}
            </div>
          )}

          {L === "stairs" && (
            <div className="mt-10 flex flex-wrap items-end justify-center gap-3 md:gap-5">
              {it.map((x, j) => <Card key={j} it={x} cs={cs} style={{ marginBottom: j * 36 }} />)}
            </div>
          )}

          {L === "list" && (
            <div className="mt-6 space-y-4">
              {it.map(([ic, t, d], j) => (
                <motion.div key={j} variants={item} className={`k ${cs} row items-center gap-5`}>
                  <span className="ic">{ic}</span>
                  <div><h3 className="text-base md:text-2xl">{t}</h3><p className="text-sm opacity-80 md:text-base">{d}</p></div>
                </motion.div>
              ))}
            </div>
          )}

          {L === "scenes" && (
            <div className="mt-8 flex flex-wrap items-start justify-center gap-3 md:gap-10">
              {it.map(([key, t, d], j) => (
                <motion.div key={j} variants={item} className="w-[27vw] max-w-56 text-center md:w-56">
                  <Scene k={key} />
                  <h3 className="mt-2 text-xs font-medium md:text-lg">{t}</h3>
                  {d && <p className="mt-1 hidden text-sm opacity-80 md:block">{d}</p>}
                </motion.div>
              ))}
            </div>
          )}

          {L === "demo" && <Demo />}
          {L === "langs" && <Langs />}

          {s.foot && <motion.p variants={item} className="acc mt-8 text-base md:text-xl">{s.foot}</motion.p>}

          {s.qr && (
            <motion.div variants={item} className="mt-6 flex flex-col items-center gap-3">
              <div className="rounded-2xl bg-white p-3"><QRCodeSVG value={GITHUB_URL} size={150} /></div>
              <p className="acc text-sm md:text-base">Мы сами написали этот проект — код на GitHub</p>
            </motion.div>
          )}
          {s.btn && (
            <motion.button variants={item} onClick={() => go(0)}
              className="mt-6 rounded-full px-8 py-3 font-semibold text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              style={{ background: `hsl(${s.h} 90% 72%)` }}>В начало</motion.button>
          )}
        </motion.div>
      </section>
    </V.Provider>
  );
}
