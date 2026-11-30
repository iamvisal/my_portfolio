"use client";

import dynamic from "next/dynamic";
import type { HeroProfileImageProps } from "@/components/sections/HeroProfileImage";

function HeroProfileImageFallback() {
  return (
    <div className="relative mx-auto w-full max-w-[19rem] sm:max-w-[21rem] lg:max-w-[20rem] xl:max-w-[27rem]">
      <div
        aria-hidden="true"
        className="absolute -inset-8 rounded-[2.5rem] bg-[radial-gradient(circle_at_50%_35%,rgba(37,99,235,0.22)_0%,rgba(37,99,235,0.09)_38%,rgba(79,70,229,0.05)_58%,transparent_75%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="absolute -inset-3 rounded-card bg-gradient-to-br from-accent/10 via-surface/60 to-accent-indigo/10 blur-xl"
      />
      <div className="relative aspect-[4/5] w-full rounded-card border border-border bg-surface p-2.5 shadow-card">
        <div className="size-full rounded-control border border-border bg-surface-secondary" />
      </div>
    </div>
  );
}

const HeroProfileImage = dynamic(
  () =>
    import("@/components/sections/HeroProfileImage").then(
      (module) => module.HeroProfileImage,
    ),
  {
    ssr: false,
    loading: () => <HeroProfileImageFallback />,
  },
);

export function HeroProfileImageClient(props: HeroProfileImageProps) {
  return <HeroProfileImage {...props} />;
}
