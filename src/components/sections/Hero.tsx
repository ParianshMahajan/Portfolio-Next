"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { heroRoles, heroTicker, profile } from "@/data/site";
import { useIntro } from "@/components/layout/Intro";
import { DotField } from "@/components/visuals/DotField";
import { Wireframe } from "@/components/visuals/Wireframe";
import { SplitText } from "@/components/primitives/SplitText";
import { ActionLink } from "@/components/primitives/ActionLink";
import { Marquee } from "@/components/primitives/Marquee";
import { useReducedMotion } from "@/hooks/useMediaFlags";

export function Hero() {
  const { ready } = useIntro();
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const nameY = useTransform(scrollYProgress, [0, 1], ["0%", "-24%"]);
  const fieldOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const fieldScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const metaOpacity = useTransform(scrollYProgress, [0, 0.35], [1, 0]);

  return (
    <section
      ref={ref}
      id="index"
      className="relative flex min-h-[86svh] flex-col justify-between overflow-hidden pt-[72px] pb-0 md:min-h-[100svh]"
    >
      <motion.div
        className="absolute inset-0 z-0"
        style={reduced ? undefined : { opacity: fieldOpacity, scale: fieldScale }}
      >
        <DotField className="h-full w-full" />
        <div className="absolute inset-0 bg-[radial-gradient(85%_70%_at_50%_42%,transparent_0%,rgba(6,7,9,0.55)_62%,var(--color-void)_100%)]" />
      </motion.div>

      {/* Blueprint column rules */}
      <div aria-hidden className="u-container pointer-events-none absolute inset-0 z-0">
        <div className="u-grid-lines h-full w-full opacity-60" />
      </div>

      <motion.div
        className="u-container relative z-10 flex items-start justify-between gap-6 pt-6 md:pt-14"
        style={reduced ? undefined : { opacity: metaOpacity }}
      >
        <IntroLine delay={0.05} play={ready}>
          <p className="u-mono text-dim">
            {profile.role}
            <span className="mt-1.5 block font-sans text-[12px] tracking-normal text-ash normal-case sm:text-[13px]">
              {profile.discipline}
            </span>
          </p>
        </IntroLine>
        <IntroLine delay={0.12} play={ready} className="text-right">
          <p className="u-mono text-dim">
            Based in
            <span className="mt-1.5 block font-sans text-[12px] tracking-normal text-ash normal-case sm:text-[13px]">
              {profile.location}
            </span>
          </p>
        </IntroLine>
      </motion.div>

      <motion.div className="u-container relative z-10 py-6 md:py-10" style={reduced ? undefined : { y: nameY }}>
        <h1 className="u-display u-fluid-hero text-bone">
          <SplitText text="Pariansh" by="char" immediate play={ready} delay={0.12} stagger={0.032} as="span" />
          <span className="mt-1 flex items-center md:mt-2">
            <Wireframe play={ready} />
            <SplitText text="Mahajan" by="char" immediate play={ready} delay={0.3} stagger={0.032} as="span" />
          </span>
        </h1>
      </motion.div>

      <div className="u-container relative z-10">
        <div className="grid gap-6 border-t border-edge py-6 md:py-8 lg:grid-cols-12 lg:items-start lg:gap-6">
          <IntroLine delay={0.6} play={ready} className="lg:col-span-3">
            <RoleRotator />
          </IntroLine>

          <IntroLine delay={0.68} play={ready} className="lg:col-span-5">
            <p className="u-pretty u-fluid-body max-w-lg leading-relaxed text-ash">{profile.statement}</p>
          </IntroLine>

          <IntroLine delay={0.76} play={ready} className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3 lg:col-span-4 lg:justify-end">
            <ActionLink href="/projects" variant="solid">
              View work
            </ActionLink>
            <ActionLink href={profile.resume} variant="outline" external>
              Résumé
            </ActionLink>
          </IntroLine>
        </div>
      </div>

      <div className="relative z-10 border-t border-edge">
        <Marquee duration={44} className="py-3.5">
          {heroTicker.map((item, index) => (
            <span key={`${item}-${index}`} className="flex items-center">
              <span className="u-mono px-6 text-dim">{item}</span>
              <span className="h-1 w-1 rounded-full bg-signal/70" />
            </span>
          ))}
        </Marquee>
      </div>

    </section>
  );
}

function IntroLine({
  children,
  delay,
  play,
  className,
}: {
  children: React.ReactNode;
  delay: number;
  play: boolean;
  className?: string;
}) {
  const reduced = useReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      animate={play ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay }}
    >
      {children}
    </motion.div>
  );
}

function RoleRotator() {
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % heroRoles.length), 2600);
    return () => window.clearInterval(id);
  }, [reduced]);

  return (
    <div>
      <span className="u-mono mb-2 block text-dim">Focus</span>
      <div className="relative h-7 overflow-hidden">
        <AnimatePresence initial={false}>
          <motion.span
            key={heroRoles[index]}
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            exit={{ y: "-100%", opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 u-fluid-body font-medium text-bone"
          >
            {heroRoles[index]}
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  );
}
