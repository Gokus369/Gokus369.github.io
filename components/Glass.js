"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

const COLS = 11;
const ROWS = 7;

// Cuts a pane into jagged triangles, each with its own flight path.
function createShards(width, height) {
  const grid = [];
  for (let y = 0; y <= ROWS; y++) {
    for (let x = 0; x <= COLS; x++) {
      const jitterX = x > 0 && x < COLS ? (Math.random() - 0.5) * 0.7 : 0;
      const jitterY = y > 0 && y < ROWS ? (Math.random() - 0.5) * 0.7 : 0;
      grid.push(new THREE.Vector2(((x + jitterX) / COLS - 0.5) * width, ((y + jitterY) / ROWS - 0.5) * height));
    }
  }

  const shards = [];
  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
      const a = y * (COLS + 1) + x;
      const b = a + 1;
      const c = a + COLS + 1;
      const d = c + 1;
      [[a, b, d], [a, d, c]].forEach((corners) => {
        const verts = corners.map((i) => new THREE.Vector3(grid[i].x, grid[i].y, 0));
        const centre = verts.reduce((sum, v) => sum.add(v), new THREE.Vector3()).divideScalar(3);
        const geometry = new THREE.BufferGeometry().setFromPoints(verts.map((v) => v.sub(centre)));
        const distance = Math.hypot(centre.x / width, centre.y / height); // 0 in the middle
        shards.push({
          geometry,
          edges: new THREE.EdgesGeometry(geometry),
          centre,
          delay: distance * 0.35,
          fly: new THREE.Vector3(centre.x * (0.5 + Math.random()), centre.y * (0.5 + Math.random()) - Math.random() * 2, 2 + Math.random() * 7),
          spin: new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).multiplyScalar(7),
          shade: 0.05 + Math.random() * 0.13,
        });
      });
    }
  }
  return shards;
}

function Pane({ progress }) {
  const { width, height } = useThree((state) => state.viewport);
  const shards = useMemo(() => createShards(width * 1.04, height * 1.04), [width, height]);
  const group = useRef(null);
  const eased = useRef(0);

  useEffect(() => () => shards.forEach((s) => { s.geometry.dispose(); s.edges.dispose(); }), [shards]);

  useFrame((_, delta) => {
    eased.current = THREE.MathUtils.damp(eased.current, progress.current, 6, delta);
    group.current.children.forEach((mesh, i) => {
      const shard = shards[i];
      if (!shard) return;
      const t = THREE.MathUtils.clamp((eased.current - 0.2 - shard.delay * 0.5) / 0.55, 0, 1);
      const k = t * t;
      mesh.position.copy(shard.centre).addScaledVector(shard.fly, k);
      mesh.rotation.set(shard.spin.x * k, shard.spin.y * k, shard.spin.z * k);
      const fade = 1 - THREE.MathUtils.smoothstep(t, 0.6, 1);
      const cracked = THREE.MathUtils.smoothstep(eased.current, 0.08, 0.22); // cracks show before the break
      mesh.material.opacity = shard.shade * fade;
      mesh.children[0].material.opacity = (0.04 + cracked * 0.6) * fade;
    });
  });

  return (
    <group ref={group}>
      {shards.map((shard, i) => (
        <mesh key={i} geometry={shard.geometry} position={shard.centre}>
          <meshBasicMaterial color="#9fd4ff" transparent side={THREE.DoubleSide} depthWrite={false} />
          <lineSegments geometry={shard.edges}>
            <lineBasicMaterial color="#ffffff" transparent depthWrite={false} />
          </lineSegments>
        </mesh>
      ))}
    </group>
  );
}

export default function Glass({ progress, active }) {
  return (
    <Canvas camera={{ position: [0, 0, 10], fov: 45 }} dpr={[1, 1.75]} frameloop={active ? "always" : "never"}>
      <Pane progress={progress} />
    </Canvas>
  );
}
