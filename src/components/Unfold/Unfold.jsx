import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { paperFor } from './crumple';
import './Unfold.css';

const DURATION = 900; // ms


// for the grain dots
function seeded(seed) {
  return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
}

// cover image printed on a sheet of paper, as sharp as the screen allows
function paperTexture(img, aspect, pixelWidth, maxSize) {
  const canvas = document.createElement('canvas');
  const longest = Math.min(maxSize, 4096);
  canvas.width = Math.round(Math.min(pixelWidth, longest, longest * aspect));
  canvas.height = Math.round(canvas.width / aspect);
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingQuality = 'high';
  ctx.fillStyle = '#f4eee1';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const margin = canvas.width * 0.04;
  const scale = Math.min(
    (canvas.width - margin * 2) / img.width,
    (canvas.height - margin * 2) / img.height,
  );
  const w = img.width * scale;
  const h = img.height * scale;
  const x = (canvas.width - w) / 2;
  const y = (canvas.height - h) / 2;

  // grain goes under the picture, so the picture stays clean
  const rand = seeded(11);
  for (let i = 0; i < 14000; i++) {
    ctx.fillStyle = `rgba(90, 70, 50, ${rand() * 0.1})`;
    ctx.fillRect(rand() * canvas.width, rand() * canvas.height, 2, 2);
  }
  ctx.drawImage(img, x, y, w, h);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export default function Unfold({ image, onDone }) {
  const mount = useRef(null);

  useEffect(() => {
    const el = mount.current;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      onDone(); // no WebGL: just open the project
      return;
    }

    const width = el.clientWidth;
    const height = el.clientHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 50);
    camera.position.z = 5;
    const viewH = 2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(17.5));
    const viewW = viewH * camera.aspect;

    const sheetW = viewW * 1.02;
    const sheetH = viewH * 1.02;

    scene.add(new THREE.AmbientLight(0xffffff, 1.7));
    const sun = new THREE.DirectionalLight(0xffffff, 2);
    sun.position.set(-2, 3, 4);
    scene.add(sun);

    const paper = paperFor(width / height);
    const corners = paper.triangles;

    // every triangle gets its own corners, so each facet is shaded flat
    const geometry = new THREE.BufferGeometry();
    const position = new THREE.BufferAttribute(new Float32Array(corners.length * 3), 3);
    const uv = new Float32Array(corners.length * 2);
    corners.forEach((v, i) => uv.set(paper.uvs.subarray(v * 2, v * 2 + 2), i * 2));
    geometry.setAttribute('position', position);
    geometry.setAttribute('uv', new THREE.BufferAttribute(uv, 2));

    const material = new THREE.MeshLambertMaterial({
      side: THREE.DoubleSide,
      flatShading: true,
    });
    const sheet = new THREE.Mesh(geometry, material);
    sheet.frustumCulled = false;

    let frame;
    let timer;
    let cancelled = false;

    const last = paper.frames.length - 1;

    const draw = (t) => {
      // quick to burst open, gentle to settle
      const e = 1 - (1 - t) ** 2.2;
      const at = (1 - e) * last;
      const from = paper.frames[Math.floor(at)];
      const to = paper.frames[Math.ceil(at)];
      const mix = at - Math.floor(at);
      corners.forEach((v, i) => {
        for (let c = 0; c < 3; c++) {
          const k = v * 3 + c;
          position.array[i * 3 + c] = from[k] + (to[k] - from[k]) * mix;
        }
      });
      position.needsUpdate = true;
      const spin = (1 - e) ** 2;
      sheet.rotation.set(spin * 0.5, spin * -0.9, spin * 0.6);
      renderer.render(scene, camera);
    };

    const img = new Image();
    img.onload = () => {
      if (cancelled) return;
      material.map = paperTexture(
        img,
        sheetW / sheetH,
        renderer.domElement.width,
        renderer.capabilities.maxTextureSize,
      );
      material.map.anisotropy = renderer.capabilities.getMaxAnisotropy();
      scene.add(sheet);

      let start;
      const tick = (now) => {
        start ??= now;
        const t = Math.min((now - start) / DURATION, 1);
        draw(t);
        if (t < 1) frame = requestAnimationFrame(tick);
        else timer = setTimeout(onDone, 150);
      };
      frame = requestAnimationFrame(tick);
    };
    img.onerror = onDone;
    img.src = image;

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      geometry.dispose();
      material.map?.dispose();
      material.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    };
  }, [image, onDone]);

  return <div ref={mount} className="unfold" role="status" aria-label="טוען את הפרוייקט" />;
}
