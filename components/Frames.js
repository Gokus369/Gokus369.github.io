"use client";

import { useEffect, useRef } from "react";

// A clip that plays with the scroll: numbered frames (001.webp, 002.webp, ...) drawn on a canvas.
// useCinema.js sends a "scrub" event with the scene's scroll progress (0 to 1).
export default function Frames({ path, count, width = 1280, height = 720 }) {
  const canvas = useRef(null);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el.getContext("2d");
    const images = [];
    let wanted = 0;
    let shown = -1;

    const draw = () => {
      // Use the wanted frame, or the closest earlier one that has loaded.
      let i = wanted;
      while (i > 0 && !images[i]?.complete) i--;
      if (i === shown || !images[i]?.complete || !images[i].naturalWidth) return;
      ctx.drawImage(images[i], 0, 0, width, height);
      shown = i;
    };
    const onScrub = (e) => {
      wanted = Math.round(e.detail * (count - 1));
      draw();
    };
    // Frames start downloading shortly before the scene comes on screen.
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      for (let i = 0; i < count; i++) {
        images[i] = new Image();
        images[i].onload = draw;
        images[i].src = `${path}/${String(i + 1).padStart(3, "0")}.webp`;
      }
    }, { rootMargin: "200% 0px" });

    observer.observe(el);
    el.addEventListener("scrub", onScrub);
    return () => {
      observer.disconnect();
      el.removeEventListener("scrub", onScrub);
    };
  }, [path, count, width, height]);

  return <canvas ref={canvas} className="frames" width={width} height={height} aria-hidden="true" />;
}
