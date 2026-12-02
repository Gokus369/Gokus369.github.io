"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";
import { DATA } from "../data/portfolio";
import Scene, { Slate } from "./Scene";
import Stage from "./Stage";
import Projects from "./Projects";
import Credits from "./Credits";
import Reel from "./Reel";
import Comic from "./Comic";
import Frames from "./Frames";
import useCinema from "./useCinema";

const pad = (n) => String(Math.floor(n)).padStart(2, "0");

// Menu around the head in the opening scene: [label, scene to jump to, icon path].
const ROLE_ICONS = [
  "M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 4l-3 16",
  "M4 20l1.5-5.5L16 4l4 4L9.5 18.5 4 20zM13.5 6.5l4 4",
  "M6 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM8.1 8.1L20 20M20 4L8.1 15.9",
  "M3 17l6-6 4 4 8-8M15 7h6v6",
  "M3 7h12v10H3zM15 10.5l6-3.5v10l-6-3.5",
];
const MENU = [
  ...DATA.scenes.map((s, i) => [s.role, `Scene ${pad(i + 1)} · ${s.role}`, ROLE_ICONS[i] ?? "M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"]),
  ["Showreel", "Behind the lens", "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM10 8.5l5.5 3.5-5.5 3.5z"],
  ["Works", "Selected works", "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"],
  ["Contact", "End credits", "M3 6h18v12H3zM3 7l9 6 9-6"],
];
// Half the buttons curve down the left of the head and half down the right, leaving the hair clear.
// --a is the angle from straight up, --s the side (-1 left, 1 right).
const orbit = (i) => {
  const half = Math.ceil(MENU.length / 2);
  const left = i < half;
  const step = 60 / Math.max(1, (left ? half : MENU.length - half) - 1);
  return { "--i": i, "--s": left ? -1 : 1, "--a": `${left ? -115 + i * step : 55 + (i - half) * step}deg` };
};

export default function Film() {
  const [rolling, setRolling] = useState(false);
  const [label, setLabel] = useState("Opening");
  const [viewing, setViewing] = useState(false);
  const calm = false; // full motion for every visitor
  const film = useRef(null);
  const bar = useRef(null);
  const timecode = useRef(null);
  const hands = useRef(0);
  const countdown = useRef(0);

  const replay = useCinema({ rolling, calm, paused: viewing, root: film, progress: { hands, countdown }, onScene: setLabel });

  // The film starts on load.
  useEffect(() => {
    scrollTo({ top: 0, behavior: "instant" });
    setRolling(true);
  }, []);

  // Progress bar and 24 fps timecode.
  useEffect(() => {
    if (!rolling) return;
    const trigger = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => gsap.set(bar.current, { width: `${self.progress * 100}%` }),
    });
    const start = performance.now();
    let frame;
    const tick = () => {
      const f = Math.floor(((performance.now() - start) / 1000) * 24);
      const s = Math.floor(f / 24);
      timecode.current.textContent = [s / 3600, (s / 60) % 60, s % 60, f % 24].map(pad).join(":");
      frame = requestAnimationFrame(tick);
    };
    tick();
    return () => {
      trigger.kill();
      cancelAnimationFrame(frame);
    };
  }, [rolling]);

  return (
    <>
      <div className="grain" aria-hidden="true" />

      <header className="bar top">
        <div id="progress" ref={bar} />
        <span>{DATA.name}</span>
      </header>
      <footer className="bar bottom">
        <span>{label}</span>
        <span id="timecode" ref={timecode}>00:00:00:00</span>
      </footer>

      <main ref={film}>
        <Scene label="Opening" hue={30} className="hero has-reel">
          <Reel name="hero" active={rolling} position="50% 30%" />
          <Slate>Now showing</Slate>
          <h1 className="reveal">{DATA.name}</h1>
          <p className="lead reveal">{DATA.tagline}</p>
          <div className="roles reveal">
            {DATA.scenes.map((s) => <span key={s.role}>{s.role}</span>)}
          </div>
          <nav className="orbit reveal" aria-label="Sections">
            {MENU.map(([name, scene, icon], i) => (
              <button key={name} style={orbit(i)} data-label={name} aria-label={name} onClick={() => replay(scene)}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d={icon} /></svg>
              </button>
            ))}
          </nav>
        </Scene>

        <Stage effect="hands" label="The idea" hue={32} progress={hands}>
          <p className="slate">Prologue</p>
          <h2>Every film starts with an idea</h2>
        </Stage>

        {DATA.scenes.map((s, i) => {
          const number = String(i + 1).padStart(2, "0");
          const name = `Scene ${number} · ${s.role}`;
          return (
            <Scene key={s.role} label={name} hue={s.hue} className={s.frames ? "role has-frames" : "role"}>
              {s.frames && <Frames path={s.frames.path} count={s.frames.count} />}
              <div className="content">
                <p className="slate">{name}</p>
                <h2>{s.title}</h2>
                <p className="lead">{s.text}</p>
                <ul className="tags">
                  {s.tags.map((t) => <li key={t}>{t}</li>)}
                </ul>
              </div>
              {!s.frames && <Comic index={i} number={number} />}
              {!s.frames && <span className="num" aria-hidden="true">{number}</span>}
            </Scene>
          );
        })}

        <Stage effect="countdown" label="Countdown" hue={32} progress={countdown}>
          <p className="slate">Coming up · The showreel</p>
        </Stage>

        <Scene label="Behind the lens" hue={0} className="lens has-reel">
          <Reel name="projector" position="25% 50%" tint="right" />
          <div className="lens-text">
            <Slate>Rolling</Slate>
            <h2 className="reveal">Behind the lens</h2>
            <p className="lead reveal">Every project is shot, cut and shipped like a film. Here is the reel.</p>
          </div>
        </Scene>

        <Projects calm={calm} onToggle={setViewing} />
        <Credits onReplay={replay} />
      </main>
    </>
  );
}
