import { ArrowRight, ExternalLink } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { Container } from "@/components/layout/Container";
import { HeroProfileImageClient } from "@/components/sections/HeroProfileImageClient";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SectionBackground } from "@/components/ui/SectionBackground";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { profile } from "@/data/profile";
import { HeroWaveBackground } from "@/components/ui/HeroWaveBackground";

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden bg-hero-base"
    >
      <SectionBackground variant="hero" />
      <HeroWaveBackground name={profile.name} role={profile.role} />

      <Container className="relative z-10 flex min-h-[100svh] max-w-7xl items-center pb-12 pt-24 sm:pb-14 sm:pt-24 lg:pb-14 lg:pt-16">
        <div className="grid w-full items-center gap-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-20">
          <Reveal className="w-full max-w-2xl">
            <div className="flex flex-wrap items-center gap-3">
              <Badge
                variant="accent"
                className="gap-2 border-accent/20 bg-surface/80 px-3 py-1"
              >
                <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
                {profile.role}
              </Badge>
             
            </div>

            <h1
              id="hero-heading"
              className="mt-7 text-balance text-3xl font-semibold leading-[1.05] tracking-[-0.03em] text-foreground sm:text-5xl lg:text-6xl"
            >
              <span className="block">Code to Production</span>
              <span className="hero-gradient-text block">Across the Whole Life Cycle.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-muted sm:text-lg">
              {profile.summary}
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button href="/#projects" size="lg" className="w-full sm:w-auto">
                View Projects
                <ArrowRight className="size-4" aria-hidden="true" />
              </Button>
              {profile.resumePath && (
                <Button
                  href="https://www.linkedin.com/"
                  target="_blank"
                  variant="ghost"
                  size="lg"
                  className="w-full sm:w-auto cursor-pointer"
                >
                  View CV
                  <ExternalLink className="size-4" aria-hidden="true" />
                </Button>
              )}
            </div>

            <SocialLinks className="mt-6" />
          </Reveal>

          <Reveal delay={0.12} className="w-full">
            {profile.photo && (
              <HeroProfileImageClient
                photo={profile.photo}
                transparentPhoto={profile.transparentPhoto}
                name={profile.name}
                role={profile.role}
              />
            )}
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
