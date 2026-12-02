"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const effects = {
  hands: dynamic(() => import("./Particles"), { ssr: false }),
  countdown: dynamic(() => import("./Countdown"), { ssr: false }),
};

// A full-screen animated scene. It only renders frames while it is on screen.
export default function Stage({ effect, label, hue, progress, children }) {
  const section = useRef(null);
  const [active, setActive] = useState(false);
  const Effect = effects[effect];

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting));
    observer.observe(section.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={section} className={`scene stage ${effect}`} data-label={label} data-stage={effect} style={{ "--h": hue }}>
      <div className="stage-text">{children}</div>
      <div className="stage-canvas" aria-hidden="true">
        <Effect progress={progress} active={active} />
      </div>
    </section>
  );
}
