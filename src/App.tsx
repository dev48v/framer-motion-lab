import { useRef, useState } from "react";
import { motion, type Transition } from "framer-motion";

function Section({ title, children, code }: { title: string; children: React.ReactNode; code: string }) {
  return (
    <section className="card">
      <h2>{title}</h2>
      <div className="demo">{children}</div>
      <pre className="code">{code}</pre>
    </section>
  );
}

function SpringTuner() {
  const [on, setOn] = useState(false);
  const [type, setType] = useState<"spring" | "tween">("spring");
  const [stiffness, setStiff] = useState(300);
  const [damping, setDamp] = useState(18);
  const [mass, setMass] = useState(1);
  const [duration, setDur] = useState(0.6);
  const [ease, setEase] = useState("easeInOut");

  const transition: Transition = type === "spring" ? { type: "spring", stiffness, damping, mass } : { type: "tween", duration, ease: ease as never };
  const ratio = damping / (2 * Math.sqrt(stiffness * mass));
  const feel = ratio < 1 ? `underdamped — bounces (ζ≈${ratio.toFixed(2)})` : ratio < 1.02 ? "critically damped — no overshoot" : `overdamped — slow, no bounce (ζ≈${ratio.toFixed(2)})`;
  const code =
    type === "spring"
      ? `<motion.div\n  animate={{ x: ${on ? 260 : 0} }}\n  transition={{ type: "spring",\n    stiffness: ${stiffness}, damping: ${damping}, mass: ${mass} }}\n/>`
      : `<motion.div\n  animate={{ x: ${on ? 260 : 0} }}\n  transition={{ type: "tween",\n    duration: ${duration}, ease: "${ease}" }}\n/>`;

  return (
    <Section title="1 · Spring vs Tween" code={code}>
      <div className="track">
        <motion.div className="box move" animate={{ x: on ? 260 : 0 }} transition={transition} />
      </div>
      <div className="row">
        <button className="btn primary" onClick={() => setOn((o) => !o)}>animate →</button>
        <div className="seg">
          <button className={"sb" + (type === "spring" ? " on" : "")} onClick={() => setType("spring")}>spring</button>
          <button className={"sb" + (type === "tween" ? " on" : "")} onClick={() => setType("tween")}>tween</button>
        </div>
      </div>
      {type === "spring" ? (
        <div className="sliders">
          <label>stiffness <b>{stiffness}</b><input type="range" min={20} max={800} value={stiffness} onChange={(e) => setStiff(+e.target.value)} /></label>
          <label>damping <b>{damping}</b><input type="range" min={1} max={60} value={damping} onChange={(e) => setDamp(+e.target.value)} /></label>
          <label>mass <b>{mass}</b><input type="range" min={0.2} max={5} step={0.1} value={mass} onChange={(e) => setMass(+e.target.value)} /></label>
          <div className="feel">{feel}</div>
        </div>
      ) : (
        <div className="sliders">
          <label>duration <b>{duration}s</b><input type="range" min={0.1} max={2} step={0.1} value={duration} onChange={(e) => setDur(+e.target.value)} /></label>
          <label>ease
            <select value={ease} onChange={(e) => setEase(e.target.value)}>
              <option>linear</option><option>easeIn</option><option>easeOut</option><option>easeInOut</option><option>circIn</option><option>circOut</option><option>backInOut</option>
            </select>
          </label>
          <div className="feel">tween = fixed duration; spring = physics (no duration, it settles)</div>
        </div>
      )}
    </Section>
  );
}

function Gestures() {
  return (
    <Section title="2 · Gestures — whileHover / whileTap" code={`<motion.div\n  whileHover={{ scale: 1.12, rotate: 3 }}\n  whileTap={{ scale: 0.92 }}\n  transition={{ type: "spring", stiffness: 400, damping: 15 }}\n/>`}>
      <div className="center">
        <motion.div className="box gest" whileHover={{ scale: 1.12, rotate: 3 }} whileTap={{ scale: 0.92 }} transition={{ type: "spring", stiffness: 400, damping: 15 }}>
          hover / tap
        </motion.div>
      </div>
      <p className="hint">One prop each — no state, no event handlers. Motion animates in on hover and back out automatically.</p>
    </Section>
  );
}

function Drag() {
  const area = useRef<HTMLDivElement>(null);
  return (
    <Section title="3 · Drag — with constraints" code={`const area = useRef(null);\n<div ref={area}>\n  <motion.div drag\n    dragConstraints={area}\n    dragElastic={0.2} />\n</div>`}>
      <div className="dragarea" ref={area}>
        <motion.div className="box drag" drag dragConstraints={area} dragElastic={0.2} whileDrag={{ scale: 1.08 }}>drag me</motion.div>
      </div>
      <p className="hint">Fling it at a wall — <code>dragElastic</code> gives that rubber-band pull past the edge, then it snaps back inside <code>dragConstraints</code>.</p>
    </Section>
  );
}

function Stagger() {
  const [k, setK] = useState(0);
  const items = ["Fetch data", "Parse response", "Update store", "Render list", "Fade in ✨"];
  const container = { hidden: {}, show: { transition: { staggerChildren: 0.09 } } };
  const item = { hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0 } };
  return (
    <Section title="4 · Stagger — orchestrated children" code={`const container = { show: {\n  transition: { staggerChildren: 0.09 } } };\nconst item = { hidden: { opacity:0, y:18 },\n               show:   { opacity:1, y:0 } };\n<motion.ul variants={container} initial="hidden" animate="show">\n  {items.map(t => <motion.li variants={item} />)}\n</motion.ul>`}>
      <motion.ul key={k} className="stagger" variants={container} initial="hidden" animate="show">
        {items.map((t) => (
          <motion.li key={t} variants={item} transition={{ type: "spring", stiffness: 500, damping: 30 }}>{t}</motion.li>
        ))}
      </motion.ul>
      <div className="row"><button className="btn" onClick={() => setK((x) => x + 1)}>↻ replay</button></div>
      <p className="hint">The parent's <code>staggerChildren</code> delays each child — one variant definition orchestrates the whole list.</p>
    </Section>
  );
}

export default function App() {
  return (
    <div className="wrap">
      <header className="top">
        <h1><span className="atom">⚛️</span> Framer Motion Lab</h1>
        <a className="gh" href="https://github.com/dev48v/framer-motion-lab" target="_blank" rel="noopener">★ Star on GitHub</a>
      </header>
      <p className="sub">
        A hands-on <b>Framer Motion</b> playground. Tune a <b>spring</b> against a <b>tween</b> and feel the difference, then try
        <b> gestures</b>, <b>drag</b> with constraints, and <b>staggered</b> entrances — each with the exact code beside it.
      </p>
      <div className="grid">
        <SpringTuner />
        <Gestures />
        <Drag />
        <Stagger />
      </div>
      <div className="tips">
        <b>The one that matters:</b> a <b>tween</b> has a fixed <code>duration</code> — it always takes the same time regardless of
        distance. A <b>spring</b> has no duration; it's physics (<code>stiffness</code>, <code>damping</code>, <code>mass</code>) and
        settles naturally, so it feels alive and handles interruptions gracefully. Crank <b>damping</b> down and watch it bounce
        (underdamped); raise it and the overshoot disappears. That's why springs win for anything a user can interrupt — drags,
        toggles, gestures.
      </div>
      <footer>Real Framer Motion 11 · every demo is live · <a href="https://dev48v.infy.uk">← dev48v.infy.uk</a></footer>
    </div>
  );
}
