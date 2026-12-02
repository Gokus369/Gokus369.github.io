"use client";

import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { DATA } from "../data/portfolio";
import Scene, { Slate } from "./Scene";

// A poster that grows into a full-screen scene.
function FullScene({ project, onClose }) {
  const panel = useRef(null);

  useEffect(() => {
    panel.current.showModal();
  }, []);

  return (
    <dialog ref={panel} className="full" data-lenis-prevent onCancel={(e) => { e.preventDefault(); onClose(); }}>
      <motion.div className="full-card" layoutId={project.title} style={{ "--h": project.hue }}>
        {project.image && <img src={project.image} alt="" />}
        <motion.div className="full-body" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.35 } }} exit={{ opacity: 0 }}>
          <p className="slate">{project.kind}</p>
          <h2>{project.title}</h2>
          <p className="lead">{project.text}</p>
          {/* A recording of the site plays in the browser frame; without one, the screenshot shows. */}
          {(project.video || project.shot) && (
            <figure className="browser">
              <div className="browser-bar" aria-hidden="true"><i /><i /><i /></div>
              {project.video
                ? <video src={project.video} poster={project.shot || undefined} autoPlay muted loop playsInline controls />
                : <img src={project.shot} alt={`${project.title} homepage`} />}
            </figure>
          )}
          <div className="actions">
            {project.link && <a className="cta" href={project.link} target="_blank" rel="noopener noreferrer">Open project</a>}
            <button className="cta" onClick={onClose}>Close</button>
          </div>
        </motion.div>
      </motion.div>
    </dialog>
  );
}

export default function Projects({ calm, onToggle }) {
  const [open, setOpen] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const show = (project) => {
    setOpen(project);
    onToggle(Boolean(project));
  };

  return (
    <MotionConfig reducedMotion={calm ? "always" : "never"} transition={{ duration: 0.7, ease: [0.7, 0, 0.2, 1] }}>
      <Scene label="Selected works" hue={20}>
        <Slate>Now showing</Slate>
        <h2 className="reveal">Selected Works</h2>
        <div className="posters reveal">
          {DATA.projects.map((p) => (
            <motion.button key={p.title} layoutId={p.title} className={p.video ? "poster has-video" : "poster"} style={{ "--h": p.hue }} whileHover={{ y: -10 }} onClick={() => show(p)}>
              {p.image && <img src={p.image} alt="" />}
              <span className="k">{p.kind}</span>
              <span className="t">{p.title}</span>
              <span className="d">{p.text}</span>
            </motion.button>
          ))}
        </div>
      </Scene>

      {/* Rendered on <body> so the scene's transforms do not affect it. */}
      {mounted && createPortal(
        <AnimatePresence>
          {open && <FullScene key={open.title} project={open} onClose={() => show(null)} />}
        </AnimatePresence>,
        document.body
      )}
    </MotionConfig>
  );
}
