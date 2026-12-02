"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { DATA } from "../data/portfolio";

// A film clapperboard made of particles. The shape is drawn on a 2D canvas
// and the particles settle on its painted pixels.
const PX = 100; // canvas pixels per world unit
const W = 4.2; // board width
const BODY = 2.6; // slate height
const STICK = 0.42; // height of each striped stick
const BOTTOM = -1.5; // world y of the slate's bottom edge
const HINGE = [-W / 2, BOTTOM + BODY + STICK + 0.05]; // pivot of the top stick
const OPEN = 0.3; // radians the top stick is raised before the clap

function paint(height, draw) {
  const canvas = document.createElement("canvas");
  canvas.width = W * PX;
  canvas.height = height * PX;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = ctx.strokeStyle = "#fff";
  draw(ctx, canvas.width, canvas.height);
  const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const pixels = [];
  for (let y = 0; y < canvas.height; y++)
    for (let x = 0; x < canvas.width; x++) if (data[(y * canvas.width + x) * 4 + 3] > 128) pixels.push(x, y);
  return { pixels, height: canvas.height };
}

function stripes(ctx, top, w, h) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, top, w, h);
  ctx.clip();
  for (let x = -h; x < w + h; x += 84) {
    ctx.beginPath();
    ctx.moveTo(x, top + h);
    ctx.lineTo(x + 42, top + h);
    ctx.lineTo(x + 42 + h, top);
    ctx.lineTo(x + h, top);
    ctx.fill();
  }
  ctx.restore();
  ctx.lineWidth = 4;
  ctx.strokeRect(2, top + 2, w - 4, h - 4);
}

function createBoard(total) {
  const font = getComputedStyle(document.body).getPropertyValue("--font-display") || "Impact";
  const stickPx = STICK * PX;

  const slate = paint(BODY + STICK, (ctx, w, h) => {
    stripes(ctx, 0, w, stickPx);
    const top = stickPx;
    ctx.lineWidth = 5;
    ctx.strokeRect(2.5, top + 2.5, w - 5, h - top - 5);
    ctx.lineWidth = 3;
    const rows = [top + 92, top + 186];
    rows.forEach((y) => ctx.fillRect(0, y, w, 3));
    [w / 3, (w * 2) / 3].forEach((x) => ctx.fillRect(x, top, 3, 92));
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `64px ${font}, Impact, sans-serif`;
    ["01", "24", "A"].forEach((t, i) => ctx.fillText(t, (w * (i * 2 + 1)) / 6, top + 50));
    ctx.font = `74px ${font}, Impact, sans-serif`;
    ctx.fillText(DATA.name.toUpperCase(), w / 2, top + 143);
    ctx.font = `48px ${font}, Impact, sans-serif`;
    ctx.fillText("A PORTFOLIO FILM", w / 2, top + 225);
  });
  const stick = paint(STICK, (ctx, w, h) => stripes(ctx, 0, w, h));

  const target = new Float32Array(total * 3);
  const start = new Float32Array(total * 3);
  const hinged = new Uint8Array(total);
  const share = stick.pixels.length / (stick.pixels.length + slate.pixels.length);

  for (let i = 0; i < total; i++) {
    const onStick = Math.random() < share;
    const { pixels, height } = onStick ? stick : slate;
    const p = Math.floor((Math.random() * pixels.length) / 2) * 2;
    const x = (pixels[p] + Math.random()) / PX;
    const y = (height - pixels[p + 1] - Math.random()) / PX;
    hinged[i] = onStick;
    // Stick particles are stored relative to the hinge so they can swing.
    target.set(onStick ? [x, y, 0] : [x - W / 2, y + BOTTOM, 0], i * 3);
    target[i * 3 + 2] = (Math.random() - 0.5) * 0.1;
    start.set([(Math.random() - 0.5) * 18, (Math.random() - 0.5) * 11, (Math.random() - 0.5) * 8], i * 3);
  }
  return { target, start, hinged };
}

function Cloud({ progress }) {
  const points = useRef(null);
  const width = useThree((state) => state.viewport.width);
  const { target, start, hinged } = useMemo(() => createBoard(16000), []);
  const positions = useMemo(() => start.slice(), [start]);
  const eased = useRef(0);

  useFrame(({ clock }, delta) => {
    eased.current = THREE.MathUtils.damp(eased.current, progress.current, 5, delta);
    const k = THREE.MathUtils.smoothstep(eased.current, 0, 0.65); // gather into the board
    const angle = OPEN * (1 - THREE.MathUtils.smoothstep(eased.current, 0.78, 0.9)); // then clap
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    const time = clock.elapsedTime;
    const wobble = 0.006 + (1 - k) * 0.12;
    const array = points.current.geometry.attributes.position.array;

    for (let i = 0; i < hinged.length; i++) {
      const j = i * 3;
      let x = target[j];
      let y = target[j + 1];
      if (hinged[i]) [x, y] = [HINGE[0] + x * cos - y * sin, HINGE[1] + x * sin + y * cos];
      array[j] = start[j] + (x - start[j]) * k + Math.sin(time * 1.3 + j) * wobble;
      array[j + 1] = start[j + 1] + (y - start[j + 1]) * k + Math.sin(time * 1.3 + j + 1) * wobble;
      array[j + 2] = start[j + 2] + (target[j + 2] - start[j + 2]) * k + Math.sin(time * 1.3 + j + 2) * wobble;
    }
    points.current.geometry.attributes.position.needsUpdate = true;
    points.current.rotation.y = Math.sin(time * 0.25) * 0.12;
  });

  return (
    <points ref={points} scale={Math.min(0.66, width / 6.4)} position-y={0.6} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#ffc46b" size={0.022} transparent opacity={0.85} depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  );
}

export default function Particles({ progress, active }) {
  return (
    <Canvas camera={{ position: [0, 0, 8], fov: 45 }} dpr={[1, 1.75]} frameloop={active ? "always" : "never"}>
      <Cloud progress={progress} />
    </Canvas>
  );
}
