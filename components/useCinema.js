import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useCallback, useEffect, useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Smooth scrolling (Lenis) driving the scroll animations (GSAP ScrollTrigger).
export default function useCinema({ rolling, calm, paused, root, progress, onScene }) {
  const lenis = useRef(null);

  useEffect(() => {
    if (!rolling || calm) return;
    const instance = new Lenis({ lerp: 0.08 });
    const raf = (time) => instance.raf(time * 1000);
    instance.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    lenis.current = instance;
    return () => {
      gsap.ticker.remove(raf);
      instance.destroy();
      lenis.current = null;
    };
  }, [rolling, calm]);

  // Hold the page still before the film starts and while a project is open.
  useEffect(() => {
    const still = !rolling || paused;
    document.body.classList.toggle("locked", still);
    if (still) lenis.current?.stop();
    else lenis.current?.start();
    return () => document.body.classList.remove("locked");
  }, [rolling, paused]);

  useGSAP(
    () => {
      if (!rolling) return;
      // Triggers are created top to bottom so pinned scenes offset the ones below.
      gsap.utils.toArray(".scene").forEach((scene) => {
        const stage = scene.dataset.stage;

        if (stage) {
          if (calm) {
            progress[stage].current = stage === "hands" ? 1 : 0;
          } else {
            ScrollTrigger.create({
              trigger: scene,
              start: "top top",
              end: "+=180%",
              pin: true,
              onUpdate: (self) => (progress[stage].current = self.progress),
            });
          }
        } else if (scene.classList.contains("role") && !calm) {
          const q = gsap.utils.selector(scene);
          // Entrance while the scene scrolls in.
          gsap
            .timeline({ scrollTrigger: { trigger: scene, start: "top 80%", end: "top top", scrub: true } })
            .from(q("h2"), { xPercent: -40, scale: 1.5, opacity: 0, transformOrigin: "left center" }, 0)
            .from(q(".slate, .lead"), { y: 60, opacity: 0 }, 0.1)
            .from(q(".tags li"), { y: 40, opacity: 0, stagger: 0.08 }, 0.2)
            // The comic panel slams in, then its sound effect and speech bubble pop.
            .from(q(".comic"), { scale: 0.2, rotation: -25, opacity: 0, ease: "back.out(1.8)" }, 0.1)
            .from(q(".comic .sfx, .comic .bubble"), { scale: 0, transformOrigin: "50% 50%", ease: "back.out(3)", stagger: 0.12, duration: 0.3 }, 0.45);
          // A scene with a frame clip plays it from the moment it scrolls in until its pin ends.
          const clip = scene.querySelector("canvas.frames");
          if (clip) {
            ScrollTrigger.create({
              trigger: scene,
              start: "top 80%",
              end: "+=200%",
              onUpdate: (self) => clip.dispatchEvent(new CustomEvent("scrub", { detail: self.progress })),
            });
          }
          // Pinned camera move, then the scene fades out.
          gsap
            .timeline({ scrollTrigger: { trigger: scene, start: "top top", end: "+=120%", scrub: true, pin: true } })
            .fromTo(q(".num"), { xPercent: 30, scale: 0.8 }, { xPercent: -15, scale: 1.15, ease: "none", duration: 1 }, 0)
            .fromTo(scene, { "--zoom": 1 }, { "--zoom": 1.5, ease: "none", duration: 1 }, 0)
            .to(q(".content, .comic"), { y: -80, opacity: 0, scale: 0.92, duration: 0.3 }, 0.7);
        } else {
          ScrollTrigger.create({ trigger: scene, start: "top 80%", end: "bottom 20%", toggleClass: "in" });
        }

        ScrollTrigger.create({
          trigger: scene,
          start: "top center",
          end: () => (scene.dataset.stage && !calm ? "+=230%" : scene.classList.contains("role") && !calm ? "+=170%" : "bottom center"),
          onToggle: (self) => self.isActive && onScene(scene.dataset.label),
        });
      });
    },
    { dependencies: [rolling], scope: root }
  );

  // Scrolls to the scene with the given label, or back to the start without one.
  return useCallback(
    (label) => {
      const scene = typeof label === "string" ? root.current.querySelector(`.scene[data-label="${label}"]`) : null;
      // A pinned scene sits inside a spacer; the spacer marks where it starts.
      const target = scene?.parentElement.classList.contains("pin-spacer") ? scene.parentElement : scene;
      if (lenis.current) lenis.current.scrollTo(target ?? 0, { duration: target ? 1.8 : 2.5 });
      else if (target) target.scrollIntoView();
      else scrollTo({ top: 0 });
    },
    [root]
  );
}
