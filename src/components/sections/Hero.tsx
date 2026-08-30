"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { heroRoles, heroTicker, profile } from "@/data/site";
import { useIntro } from "@/components/layout/Intro";
import { DotField } from "@/components/visuals/DotField";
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
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden pt-[72px] pb-0"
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
        className="u-container relative z-10 flex items-start justify-between gap-8 pt-8 md:pt-14"
        style={reduced ? undefined : { opacity: metaOpacity }}
      >
        <IntroLine delay={0.05} play={ready}>
          <p className="u-mono text-dim">
            {profile.role}
            <span className="mt-1.5 block text-ash normal-case tracking-normal font-sans text-[13px]">
              {profile.discipline}
            </span>
          </p>
        </IntroLine>
        <IntroLine delay={0.12} play={ready} className="text-right">
          <p className="u-mono text-dim">
            Based in
            <span className="mt-1.5 block text-ash normal-case tracking-normal font-sans text-[13px]">
              {profile.location}
            </span>
          </p>
        </IntroLine>
      </motion.div>

      <motion.div className="u-container relative z-10 py-10" style={reduced ? undefined : { y: nameY }}>
        <h1 className="u-display u-fluid-hero text-bone">
          <SplitText text="Pariansh" by="char" immediate play={ready} delay={0.12} stagger={0.032} as="span" />
          <span className="mt-1 flex items-center gap-[0.14em] md:mt-2">
            <PortraitChip play={ready} />
            <SplitText text="Mahajan" by="char" immediate play={ready} delay={0.3} stagger={0.032} as="span" />
          </span>
        </h1>
      </motion.div>

      <div className="u-container relative z-10">
        <div className="grid gap-8 border-t border-edge py-8 md:grid-cols-12 md:items-start md:gap-6">
          <IntroLine delay={0.6} play={ready} className="md:col-span-3">
            <RoleRotator />
          </IntroLine>

          <IntroLine delay={0.68} play={ready} className="md:col-span-5">
            <p className="u-pretty max-w-lg text-[15px] leading-relaxed text-ash md:text-base">{profile.statement}</p>
          </IntroLine>

          <IntroLine delay={0.76} play={ready} className="flex flex-wrap items-center gap-3 md:col-span-4 md:justify-end">
            <ActionLink href="#work" variant="solid" cursorLabel="Work">
              View work
            </ActionLink>
            <ActionLink href={profile.resume} variant="outline" external cursorLabel="PDF">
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

function PortraitChip({ play }: { play: boolean }) {
  const reduced = useReducedMotion();

  const media = (
    <>
      <Image
        src={profile.portrait}
        alt={`Portrait of ${profile.name}`}
        fill
        priority
        sizes="200px"
        className="scale-[1.15] object-cover object-[50%_26%] brightness-125 grayscale transition-[filter] duration-700 hover:grayscale-0"
      />
      <span aria-hidden className="absolute inset-0 bg-signal/10 mix-blend-color" />
    </>
  );

  const shell = "relative inline-block h-[0.7em] w-[1.15em] shrink-0 overflow-hidden rounded-full border border-edge";

  if (reduced) {
    return (
      <span className={shell} data-cursor="hover">
        {media}
      </span>
    );
  }

  return (
    <motion.span
      className={shell}
      initial={{ clipPath: "inset(0 100% 0 0)", opacity: 0 }}
      animate={play ? { clipPath: "inset(0 0% 0 0)", opacity: 1 } : { clipPath: "inset(0 100% 0 0)", opacity: 0 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.45 }}
      data-cursor="hover"
    >
      {media}
    </motion.span>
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
      <div className="relative h-6 overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={heroRoles[index]}
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            exit={{ y: "-100%", opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 text-[15px] font-medium text-bone md:text-base"
          >
            {heroRoles[index]}
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  );
}
