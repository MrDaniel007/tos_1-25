export const E = [0.22, 1, 0.36, 1];

// 9 движений × 4 эффекта = 36 уникальных переходов. Слайд k получает свою пару автоматически,
// поэтому соседние (и вообще любые) слайды не повторяют друг друга. Можно задать вручную: en: "flip+glow".
const M = {
  warp: () => [{ scale: 3 }, { scale: 0.2 }],
  zoom: () => [{ scale: 0.5 }, { scale: 1.8 }],
  flip: (d) => [{ rotateX: d * 80, y: d * 200 }, { rotateX: -d * 80, y: -d * 200 }],
  spin: (d) => [{ rotate: -25 * d, scale: 0.3 }, { rotate: 25 * d, scale: 2.2 }],
  lift: (d) => [{ y: `${d * 100}%` }, { y: `${-d * 100}%` }],
  fold: (d) => [{ rotateY: d * 70, x: d * 150 }, { rotateY: -d * 70, x: -d * 150 }],
  skew: (d) => [{ y: `${d * 60}%`, skewY: d * 12 }, { y: `${-d * 60}%`, skewY: -d * 12 }],
  slide: (d) => [{ x: `${d * 100}%` }, { x: `${-d * 100}%` }],
  rise: (d) => [{ y: `${d * 40}%`, scale: 0.7 }, { y: `${-d * 40}%`, scale: 1.3 }],
};
const FX = {
  none: ["blur(0px)", "blur(0px)"],
  blur: ["blur(18px)", "blur(0px)"],
  glow: ["brightness(3)", "brightness(1)"],
  hue: ["hue-rotate(120deg)", "hue-rotate(0deg)"],
};
const MN = Object.keys(M), FN = Object.keys(FX);
const REST = { x: 0, y: 0, scale: 1, rotate: 0, rotateX: 0, rotateY: 0, skewY: 0, opacity: 1 };

export const pick = (k, en) => en || `${MN[k % MN.length]}+${FN[Math.floor(k / MN.length) % FN.length]}`;

export const variantsOf = (en) => {
  const [m, f] = en.split("+"), [bad, ok] = FX[f];
  return {
    in: (d) => ({ ...M[m](d)[0], opacity: 0, filter: bad }),
    on: { ...REST, filter: ok },
    out: (d) => ({ ...M[m](d)[1], opacity: 0, filter: bad }),
  };
};

// Появление элементов внутри слайда: тоже разное, по номеру слайда
const H = [{ y: 30, scale: 0.85 }, { x: -60 }, { x: 60 }, { scale: 0.3, rotate: -8 }, { rotateX: 70, y: 30 }, { y: -20, filter: "blur(14px)" }];
export const itemFor = (k) => ({
  hide: { opacity: 0, filter: "blur(0px)", ...H[k % H.length] },
  show: { opacity: 1, x: 0, y: 0, scale: 1, rotate: 0, rotateX: 0, filter: "blur(0px)", transition: { duration: 0.6, ease: E } },
});
export const wrap = { hide: {}, show: { transition: { staggerChildren: 0.13, delayChildren: 0.35 } } };
