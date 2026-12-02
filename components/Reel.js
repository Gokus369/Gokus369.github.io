"use client";

import { useEffect, useRef } from "react";

// A full-bleed looping clip behind a scene. Files live in public/media:
// <name>.webm, <name>.mp4, <name>-sm.mp4 (phones) and <name>.jpg (poster).
// It plays only while on screen, and stays on the poster in less-motion mode.
export default function Reel({ name, active = true, position = "50% 50%", tint = "bottom" }) {
  const video = useRef(null);

  useEffect(() => {
    const el = video.current;
    if (!active) {
      el.pause();
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !document.body.classList.contains("calm")) {
        el.play().catch(() => {});
      } else {
        el.pause();
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [active]);

  return (
    <div className={`reel tint-${tint}`} aria-hidden="true">
      <video
        ref={video}
        poster={`/media/${name}.jpg`}
        muted
        loop
        playsInline
        preload={active ? "auto" : "metadata"}
        style={{ objectPosition: position }}
      >
        <source src={`/media/${name}-sm.mp4`} type="video/mp4" media="(max-width: 700px)" />
        <source src={`/media/${name}.webm`} type="video/webm" />
        <source src={`/media/${name}.mp4`} type="video/mp4" />
      </video>
    </div>
  );
}
