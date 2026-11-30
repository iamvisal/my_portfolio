"use client";

import { useRef, useState, type CSSProperties, type PointerEvent } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import type { ImageAsset } from "@/types";

export interface HeroProfileImageProps {
  photo: ImageAsset;
  transparentPhoto?: ImageAsset;
  name: string;
  role: string;
}

const stageStyle: CSSProperties = { inset: "0 0 18%" };

const imageClass = "absolute inset-0 size-full object-cover object-top";

export function HeroProfileImage({ photo, transparentPhoto, name, role }: HeroProfileImageProps) {
  const reduceMotion = useReducedMotion();
  const [position, setPosition] = useState(50);
  const frameRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || !frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const percent = ((event.clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(100, Math.max(0, percent)));
  };

  return (
    <div className="relative mx-auto w-full max-w-[19rem] sm:max-w-[21rem] lg:max-w-[20rem] xl:max-w-[27rem]">
      <motion.div
        initial={false}
        animate={reduceMotion ? { y: 0 } : { y: [0, -8, 0] }}
        transition={
          reduceMotion ? { duration: 0 } : { duration: 6, repeat: Infinity, ease: "easeInOut" }
        }
        className="relative aspect-[4/5] w-full"
      >
        <div className="absolute inset-0 overflow-hidden rounded-card border border-border bg-surface p-2.5 shadow-card">
          <div
            ref={frameRef}
            onPointerMove={handlePointerMove}
            className="relative size-full overflow-hidden rounded-control border border-border bg-white"
          >
            <div className="absolute bg-white" style={stageStyle}>
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                priority
                sizes="(min-width: 1280px) 27rem, 21rem"
                className={imageClass}
              />
              {transparentPhoto && (
                <Image
                  src={transparentPhoto.src}
                  alt={transparentPhoto.alt}
                  fill
                  sizes="(min-width: 1280px) 27rem, 21rem"
                  className={imageClass}
                  style={{ clipPath: `inset(0 0 0 ${position}%)` }}
                />
              )}
            </div>

            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 bg-white px-5 pb-4 pt-3">
              <p className="text-lg font-semibold tracking-tight text-foreground">{name}</p>
              <p className="mt-1 text-sm text-muted">{role}</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}