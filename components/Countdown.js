"use client";

import { useEffect, useRef } from "react";

const clamp = (n) => Math.min(1, Math.max(0, n));

// A film-leader countdown driven by scroll: 3, 2, 1, each with one sweep of the dial,
// then the dial opens up into the next scene.
export default function Countdown({ progress, active }) {
  const dial = useRef(null);
  const digit = useRef(null);

  useEffect(() => {
    if (!active) return;
    let frame;
    const tick = () => {
      const p = progress.current;
      const t = clamp((p - 0.05) / 0.75) * 3;
      const n = Math.min(2, Math.floor(t));
      digit.current.textContent = 3 - n;
      dial.current.style.setProperty("--sweep", `${(t - n) * 360}deg`);
      dial.current.style.setProperty("--out", clamp((p - 0.82) / 0.18));
      frame = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(frame);
  }, [active, progress]);

  return (
    <div className="dial" ref={dial}>
      <i className="sweep" />
      <i className="rings" />
      <b ref={digit}>3</b>
    </div>
  );
}
