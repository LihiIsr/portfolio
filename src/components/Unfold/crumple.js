// Crumples a flat sheet into a ball with a small physics simulation and
// records the steps. Played backwards, it looks like paper opening up.

// same "random" numbers every time, so the crumple always looks good
function seeded(seed) {
  return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
}

export function simulateCrumple(width, height, { frames = 48, seed = 5 } = {}) {
  const rand = seeded(seed);
  const cell = Math.sqrt((width * height) / 420);
  const cols = Math.max(10, Math.round(width / cell));
  const rows = Math.max(10, Math.round(height / cell));
  const count = (cols + 1) * (rows + 1);

  // an irregular grid, so the creases don't line up like graph paper
  const flat = new Float32Array(count * 3);
  const uvs = new Float32Array(count * 2);
  for (let y = 0; y <= rows; y++) {
    for (let x = 0; x <= cols; x++) {
      const i = y * (cols + 1) + x;
      const u = (x + (x > 0 && x < cols ? (rand() - 0.5) * 0.7 : 0)) / cols;
      const v = (y + (y > 0 && y < rows ? (rand() - 0.5) * 0.7 : 0)) / rows;
      uvs.set([u, v], i * 2);
      flat.set([(u - 0.5) * width, (v - 0.5) * height, 0], i * 3);
    }
  }

  const triangles = [];
  const links = []; // [a, b, restLength, stiffness]
  const link = (a, b, stiffness) => {
    const dx = flat[a * 3] - flat[b * 3];
    const dy = flat[a * 3 + 1] - flat[b * 3 + 1];
    links.push([a, b, Math.hypot(dx, dy), stiffness]);
  };
  for (let y = 0; y <= rows; y++) {
    for (let x = 0; x <= cols; x++) {
      const a = y * (cols + 1) + x;
      const b = a + 1;
      const c = a + cols + 1;
      const d = c + 1;
      if (x < cols) link(a, b, 1);
      if (y < rows) link(a, c, 1);
      // weak resistance to bending
      if (x < cols - 1) link(a, a + 2, 0.18);
      if (y < rows - 1) link(a, c + cols + 1, 0.18);
      if (x === cols || y === rows) continue;
      if (rand() > 0.5) {
        triangles.push(a, b, d, a, d, c);
        link(a, d, 1);
      } else {
        triangles.push(a, b, c, b, d, c);
        link(b, c, 1);
      }
    }
  }

  const p = flat.slice();
  // a few long random ridges decide where the big folds go
  const ridges = Array.from({ length: 6 }, () => {
    const angle = rand() * Math.PI;
    const gap = Math.min(width, height) * (0.3 + rand() * 0.4);
    return [Math.cos(angle) / gap, Math.sin(angle) / gap, rand()];
  });
  for (let i = 0; i < count; i++) {
    let z = (rand() - 0.5) * cell * 0.15;
    for (const [a, b, shift] of ridges) {
      const wave = a * flat[i * 3] + b * flat[i * 3 + 1] + shift;
      // zigzag, not a smooth wave, so the ridges are sharp
      z += (Math.abs((((wave % 1) + 1) % 1) - 0.5) - 0.25) * cell * 0.7;
    }
    p[i * 3 + 2] = z;
  }

  const startRadius = Math.hypot(width, height) / 2;
  const endRadius = Math.min(width, height) * 0.23;
  const stepsPerFrame = 4;
  const steps = (frames - 1) * stepsPerFrame;
  const recorded = [flat];

  for (let step = 1; step <= steps; step++) {
    const radius = startRadius * (endRadius / startRadius) ** (step / steps);

    // squeeze everything into a shrinking, slightly lumpy ball
    for (let i = 0; i < count; i++) {
      const j = i * 3;
      const lumpy = radius * (0.82 + 0.36 * ((i * 7919) % 101) / 101);
      const d = Math.hypot(p[j], p[j + 1], p[j + 2]);
      if (d > lumpy) {
        const s = 1 - (1 - lumpy / d) * 0.6;
        p[j] *= s;
        p[j + 1] *= s;
        p[j + 2] *= s;
      }
    }

    // keep the paper from stretching
    for (let pass = 0; pass < 8; pass++) {
      for (const [a, b, rest, stiffness] of links) {
        const i = a * 3;
        const j = b * 3;
        const dx = p[j] - p[i];
        const dy = p[j + 1] - p[i + 1];
        const dz = p[j + 2] - p[i + 2];
        const d = Math.hypot(dx, dy, dz) || 1e-6;
        const f = ((d - rest) / d) * 0.5 * stiffness;
        p[i] += dx * f;
        p[i + 1] += dy * f;
        p[i + 2] += dz * f;
        p[j] -= dx * f;
        p[j + 1] -= dy * f;
        p[j + 2] -= dz * f;
      }
    }

    if (step % stepsPerFrame === 0) recorded.push(p.slice());
  }

  return { frames: recorded, uvs, triangles };
}

// height of the sheet in the 3D scene, a bit larger than the screen
export const SHEET_HEIGHT = 2 * 5 * Math.tan((17.5 * Math.PI) / 180) * 1.02;

const cache = new Map();

// the simulation takes a moment, so it runs once per screen shape
export function paperFor(aspect) {
  const key = aspect.toFixed(3);
  if (!cache.has(key)) {
    cache.set(key, simulateCrumple(SHEET_HEIGHT * aspect, SHEET_HEIGHT));
  }
  return cache.get(key);
}
