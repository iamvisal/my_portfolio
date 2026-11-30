"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

interface HeroWaveBackgroundProps {
  name: string;
  role: string;
}

const WIDTH = 1440;
const HEIGHT = 520;
const BASELINE = 250;

const SPRING_SAMPLES = 360;
const SPRING_STEP = WIDTH / SPRING_SAMPLES;
const TEXT_SAMPLES = 240;
const TEXT_START = -200;
const TEXT_END = WIDTH + 200;
const TEXT_STEP = (TEXT_END - TEXT_START) / TEXT_SAMPLES;

const WAVE_PERIOD = 7000;
const TEXT_LOOP = 32000;
const POINTER_RADIUS = 180;
const POINTER_LERP = 0.08;
const FALLBACK_PHRASE_WIDTH = 560;

function springEnvelope(x: number) {
  return (
    Math.exp(-(((x - 360) / 150) ** 2)) +
    0.8 * Math.exp(-(((x - 1080) / 170) ** 2)) +
    0.12
  );
}

function buildSpringPath(
  time: number,
  pointerX: number,
  pointerY: number,
  pointerActive: number,
  buffer: string[],
) {
  const phase = (time / WAVE_PERIOD) * Math.PI * 2;

  for (let i = 0; i <= SPRING_SAMPLES; i += 1) {
    const x = i * SPRING_STEP;
    const dx = x - pointerX;
    const influence =
      Math.exp(-(dx * dx) / (2 * POINTER_RADIUS * POINTER_RADIUS)) * pointerActive;
    const amplitude = (9 + 34 * springEnvelope(x)) * (1 + influence * 1.5);
    const y =
      BASELINE +
      Math.sin(x * 0.018 - phase) * amplitude +
      Math.sin(x * 0.006 + phase * 0.35) * 8 +
      (pointerY - BASELINE) * influence * 0.12;

    buffer[i] = `${i === 0 ? "M" : "L"}${x} ${y.toFixed(1)}`;
  }

  return buffer.join(" ");
}

function buildTextPath(
  time: number,
  pointerX: number,
  pointerY: number,
  pointerActive: number,
  buffer: string[],
) {
  for (let i = 0; i <= TEXT_SAMPLES; i += 1) {
    const x = TEXT_START + i * TEXT_STEP;
    const base =
      BASELINE +
      Math.sin(x * 0.0055 + time * 0.00028) * 30 +
      Math.sin(x * 0.0021 - time * 0.00013) * 12;
    const dx = x - pointerX;
    const influence =
      Math.exp(-(dx * dx) / (2 * (POINTER_RADIUS * 1.6) ** 2)) * pointerActive;
    const y = base + (pointerY - base) * influence * 0.22;

    buffer[i] = `${i === 0 ? "M" : "L"}${x} ${y.toFixed(1)}`;
  }

  return buffer.join(" ");
}

const restSpringPath = buildSpringPath(
  0,
  BASELINE,
  BASELINE,
  0,
  new Array<string>(SPRING_SAMPLES + 1),
);
const restTextPath = buildTextPath(
  0,
  BASELINE,
  BASELINE,
  0,
  new Array<string>(TEXT_SAMPLES + 1),
);
const ticks = Array.from({ length: 73 }, (_, i) => i);

export function HeroWaveBackground({ name, role }: HeroWaveBackgroundProps) {
  const reduceMotion = useReducedMotion();

  const svgRef = useRef<SVGSVGElement>(null);
  const springRef = useRef<SVGPathElement>(null);
  const textCurveRef = useRef<SVGPathElement>(null);
  const textPathRef = useRef<SVGTextPathElement>(null);
  const measureRef = useRef<SVGTextElement>(null);
  const springBuffer = useRef<string[]>(new Array<string>(SPRING_SAMPLES + 1));
  const textBuffer = useRef<string[]>(new Array<string>(TEXT_SAMPLES + 1));
  const pointerTarget = useRef({ x: BASELINE, y: BASELINE, active: 0 });
  const pointerSmooth = useRef({ x: BASELINE, y: BASELINE, active: 0 });

  const phrase = `${name.toUpperCase()}  ✦  ${role.toUpperCase()}  ✦  `;
  const text = phrase.repeat(12);

  useEffect(() => {
    if (reduceMotion) return;

    let cleanup: (() => void) | undefined;

    // Let React finish hydrating before mutating the rendered SVG attributes.
    const initTimer = window.setTimeout(() => {
      const svg = svgRef.current;
      if (!svg) return;

      const section = svg.closest("section");
      const measuredWidth = measureRef.current?.getComputedTextLength();
      const phraseWidth =
        measuredWidth && measuredWidth > 0 ? measuredWidth : FALLBACK_PHRASE_WIDTH;

      let frameId = 0;
      let running = false;
      let elapsed = 0;
      let lastFrame = 0;
      let inView = false;

      const draw = (time: number) => {
        const pointer = pointerSmooth.current;

        springRef.current?.setAttribute(
          "d",
          buildSpringPath(
            time,
            pointer.x,
            pointer.y,
            pointer.active,
            springBuffer.current,
          ),
        );
        textCurveRef.current?.setAttribute(
          "d",
          buildTextPath(time, pointer.x, pointer.y, pointer.active, textBuffer.current),
        );
        textPathRef.current?.setAttribute(
          "startOffset",
          `${-((time % TEXT_LOOP) / TEXT_LOOP) * phraseWidth}`,
        );
      };

      const tick = () => {
        const now = performance.now();
        if (lastFrame === 0) lastFrame = now;
        elapsed += now - lastFrame;
        lastFrame = now;

        const pointer = pointerSmooth.current;
        const target = pointerTarget.current;
        pointer.x += (target.x - pointer.x) * POINTER_LERP;
        pointer.y += (target.y - pointer.y) * POINTER_LERP;
        pointer.active += (target.active - pointer.active) * POINTER_LERP;

        draw(elapsed);
        frameId = requestAnimationFrame(tick);
      };

      const start = () => {
        if (running) return;
        running = true;
        lastFrame = 0;
        frameId = requestAnimationFrame(tick);
      };

      const stop = () => {
        if (!running) return;
        cancelAnimationFrame(frameId);
        running = false;
        lastFrame = 0;
      };

      const onPointerMove = (event: PointerEvent) => {
        if (event.pointerType !== "mouse") return;
        const matrix = svg.getScreenCTM();
        if (!matrix) return;

        try {
          const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(
            matrix.inverse(),
          );
          pointerTarget.current.x = Math.min(WIDTH + 200, Math.max(-200, point.x));
          pointerTarget.current.y = Math.min(HEIGHT, Math.max(0, point.y));
          pointerTarget.current.active = 1;
        } catch {
          // Ignore transforms that cannot be inverted.
        }
      };

      const onPointerLeave = () => {
        pointerTarget.current.active = 0;
      };

      const onVisibilityChange = () => {
        if (document.hidden) stop();
        else if (inView) start();
      };

      draw(0);

      const observer =
        typeof IntersectionObserver === "undefined"
          ? null
          : new IntersectionObserver(
              (entries) => {
                inView = entries[0]?.isIntersecting ?? false;
                if (inView && !document.hidden) start();
                else stop();
              },
              { threshold: 0 },
            );

      const observeTarget = section ?? svg;
      const rect = observeTarget.getBoundingClientRect();
      inView =
        rect.width > 0 && rect.height > 0 && rect.top < window.innerHeight && rect.bottom > 0;
      if (inView && !document.hidden) start();

      if (observer) observer.observe(observeTarget);

      section?.addEventListener("pointermove", onPointerMove);
      section?.addEventListener("pointerleave", onPointerLeave);
      document.addEventListener("visibilitychange", onVisibilityChange);

      cleanup = () => {
        stop();
        observer?.disconnect();
        section?.removeEventListener("pointermove", onPointerMove);
        section?.removeEventListener("pointerleave", onPointerLeave);
        document.removeEventListener("visibilitychange", onVisibilityChange);
      };
    }, 0);

    return () => {
      window.clearTimeout(initTimer);
      cleanup?.();
    };
  }, [reduceMotion]);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 size-full"
      >
        <defs>
          <pattern id="hero-wave-dots" width="24" height="24" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="1" fill="#94a3b8" fillOpacity="0.18" />
          </pattern>

          <radialGradient id="hero-wave-fade-gradient" cx="50%" cy="50%" r="65%">
            <stop offset="55%" stopColor="#fff" />
            <stop offset="100%" stopColor="#000" />
          </radialGradient>
          <mask id="hero-wave-fade">
            <rect width={WIDTH} height={HEIGHT} fill="url(#hero-wave-fade-gradient)" />
          </mask>

          <path ref={textCurveRef} id="hero-wave-text-path" d={restTextPath} />
        </defs>

        <text
          ref={measureRef}
          x={-WIDTH - 100}
          y={-100}
          visibility="hidden"
          fill="none"
          fontSize="13"
          letterSpacing="5"
          fontFamily="var(--font-mono), ui-monospace, monospace"
        >
          {phrase}
        </text>

        <g mask="url(#hero-wave-fade)">
          <rect width={WIDTH} height={HEIGHT} fill="url(#hero-wave-dots)" />

          <path
            ref={springRef}
            d={restSpringPath}
            fill="none"
            stroke="#94a3b8"
            strokeOpacity="0.5"
            strokeWidth="1"
          />

          <text
            fill="#64748b"
            fillOpacity="0.45"
            fontSize="13"
            letterSpacing="5"
            fontFamily="var(--font-mono), ui-monospace, monospace"
          >
            <textPath ref={textPathRef} href="#hero-wave-text-path" startOffset="0">
              {text}
            </textPath>
          </text>

          <g stroke="#94a3b8" strokeOpacity="0.5" strokeWidth="1">
            {ticks.map((i) => (
              <line
                key={i}
                x1={i * 20}
                x2={i * 20}
                y1={HEIGHT}
                y2={HEIGHT - (i % 5 === 0 ? 16 : 8)}
              />
            ))}
          </g>
        </g>
      </svg>
    </div>
  );
}
