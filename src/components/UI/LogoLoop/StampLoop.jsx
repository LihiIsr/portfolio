import { useEffect, useRef } from 'react';
import './StampLoop.css';

const WAVE = 900;   // length of one wave, px
const HEIGHT = 28;  // how far the wave goes up and down, px
const SPEED = 45;   // px per second

const waveY = (x) => HEIGHT * Math.sin((x / WAVE) * Math.PI * 2);
const slope = (x) => HEIGHT * ((Math.PI * 2) / WAVE) * Math.cos((x / WAVE) * Math.PI * 2);

// Stamps travelling along a wavy string.
export default function StampLoop({ items, spacing, ariaLabel }) {
  const boxRef = useRef(null);
  const stringRef = useRef(null);
  const stampRefs = useRef([]);
  const paused = useRef(false);

  // enough copies to fill even a very wide screen
  const copies = Math.ceil((window.screen.width + spacing * 2) / (items.length * spacing)) + 1;
  const stamps = Array.from({ length: copies }, () => items).flat();

  useEffect(() => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const total = stamps.length * spacing;
    let width = boxRef.current.clientWidth;
    let offset = 0;
    let last;
    let frame;

    const drawString = () => {
      width = boxRef.current.clientWidth;
      const middle = boxRef.current.clientHeight / 2;
      let d = '';
      for (let x = 0; x <= width + 10; x += 10) {
        // the string runs through the holes at the top of the stamps
        d += `${x ? 'L' : 'M'}${x} ${middle + waveY(x) - spacing * 0.34}`;
      }
      stringRef.current.setAttribute('d', d);
    };

    const tick = (now) => {
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      if (!paused.current && !still) offset = (offset + SPEED * dt) % total;

      stampRefs.current.forEach((el, i) => {
        if (!el) return;
        const x = ((((i * spacing - offset) % total) + total) % total) - spacing;
        const angle = Math.atan(slope(x));
        el.style.transform = `translate(${x}px, ${waveY(x)}px) translate(-50%, -50%) rotate(${angle}rad)`;
      });
      frame = requestAnimationFrame(tick);
    };

    drawString();
    const observer = new ResizeObserver(drawString);
    observer.observe(boxRef.current);
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [stamps.length, spacing]);

  return (
    <div
      ref={boxRef}
      className="stamp-loop"
      style={{ '--size': `${spacing * 0.78}px` }}
      aria-label={ariaLabel}
      onPointerEnter={(e) => { if (e.pointerType === 'mouse') paused.current = true; }}
      onPointerLeave={() => { paused.current = false; }}
      dir="ltr"
    >
      <svg className="stamp-string" aria-hidden="true">
        <path ref={stringRef} />
      </svg>
      {stamps.map((item, i) => (
        <a
          key={i}
          ref={(el) => { stampRefs.current[i] = el; }}
          className="stamp"
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-hidden={i >= items.length}
          tabIndex={i >= items.length ? -1 : undefined}
        >
          <span className="stamp-paper">
            <span className="stamp-icon">{item.node}</span>
            <span className="stamp-name">{item.title}</span>
          </span>
        </a>
      ))}
    </div>
  );
}
