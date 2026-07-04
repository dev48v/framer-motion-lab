# ⚛️ Framer Motion Lab

> **A hands-on Framer Motion playground.** Tune a spring against a tween and *feel* the difference, then try gestures, drag with constraints, and staggered entrances — each with the exact code beside it.

<p align="center">
  <a href="https://framer-motion-lab.vercel.app/"><b>▶ Live demo</b></a> &nbsp;·&nbsp;
  <a href="#whats-inside">What's inside</a> &nbsp;·&nbsp;
  <a href="#run-it-locally">Run locally</a>
</p>

<p align="center">
  <img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-ec4899" />
  <img alt="React 19" src="https://img.shields.io/badge/React-19-61dafb" />
  <img alt="Framer Motion" src="https://img.shields.io/badge/Framer%20Motion-11-e5157e" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-strict-3178c6" />
</p>

---

## Why

Motion docs list the props; they can't make you *feel* the difference between a spring and a tween, or what `stiffness` and `damping` actually do. This is four live demos with the code next to each — drag the sliders, fling the box, and the concepts land.

## What's inside

1. **Spring vs Tween** — animate a box and switch the transition type live. For springs, drag `stiffness` / `damping` / `mass` and watch the box go from bouncy (underdamped) to snappy (critically damped) to sluggish (overdamped), with the live damping ratio. For tweens, set `duration` + `ease`.
2. **Gestures** — `whileHover` and `whileTap` in one prop each. No state, no handlers; Motion animates in on hover and back out for you.
3. **Drag** — `drag` + `dragConstraints` + `dragElastic`. Fling it at the edge and watch the rubber-band pull, then the snap back inside bounds.
4. **Stagger** — parent/child variants with `staggerChildren`, so one variant definition orchestrates a whole list's entrance. Replay it.

## The one insight

A **tween** has a fixed `duration` — same time regardless of distance. A **spring** has no duration; it's physics (`stiffness`, `damping`, `mass`) and settles naturally, so it feels alive and, crucially, handles *interruptions* gracefully. That's why springs win for anything a user can interrupt — drags, toggles, gestures.

## Run it locally

```bash
npm install
npm run dev
npm run build
```

## Contributing

Ideas: `AnimatePresence` exit animations, `layout` / shared-layout (`layoutId`) demo, scroll-linked `useScroll`, `useSpring`/`useTransform` motion values. PRs welcome.

**If this made Framer Motion click, a ⭐ helps others find it.**

## License

MIT © [dev48v](https://github.com/dev48v)
