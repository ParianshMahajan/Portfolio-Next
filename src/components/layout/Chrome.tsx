"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { nav, profile, socials } from "@/data/site";
import { useActiveSection } from "@/hooks/useActiveSection";
import { scrollToSection } from "./SmoothScroll";
import { Monogram } from "./Monogram";
import { cn } from "@/lib/utils";

const SECTION_IDS = nav.filter((item) => !("href" in item)).map((item) => item.id);

export function Chrome() {
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  const pathname = usePathname();
  const router = useRouter();
  const onHome = pathname === "/";
  const sectionActive = useActiveSection(SECTION_IDS);
  const active = onHome ? sectionActive : pathname.startsWith("/projects") ? "projects" : "";

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(latest > 40);
    setHidden(latest > previous && latest > 220 && !menuOpen);
  });

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  /** Sections scroll when we are already on the home page, otherwise we route to them. */
  const go = (item: { id: string; href?: string }) => {
    setMenuOpen(false);
    if (item.href) {
      router.push(item.href);
      return;
    }
    if (!onHome) {
      router.push(item.id === "index" ? "/" : `/#${item.id}`);
      return;
    }
    window.setTimeout(() => scrollToSection(item.id), menuOpen ? 380 : 0);
  };

  return (
    <>
      <motion.header
        className={cn(
          "fixed inset-x-0 top-0 z-[200] transition-colors duration-500",
          scrolled && !menuOpen && "bg-void/70 backdrop-blur-xl",
        )}
        animate={{ y: hidden ? "-110%" : "0%" }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="u-container flex h-[72px] items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => go({ id: "index" })}
            data-cursor="hover"
            className="group flex items-center gap-3 text-bone"
            aria-label="Back to top"
          >
            <Monogram className="h-5 transition-colors duration-500 group-hover:text-signal" />
            <span className="u-mono hidden whitespace-nowrap text-dim xl:inline">Pariansh Mahajan</span>
          </button>

          <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Sections">
            {nav.slice(1).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => go(item)}
                data-cursor="hover"
                className={cn(
                  "group relative rounded-full px-3 py-2 text-[12.5px] whitespace-nowrap transition-colors duration-300",
                  active === item.id ? "text-bone" : "text-dim hover:text-bone",
                )}
              >
                {active === item.id ? (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full border border-edge bg-raise"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                ) : null}
                <span className="relative z-10 flex items-center gap-1.5">
                  <span className="u-mono text-[9px] opacity-50">{item.num}</span>
                  {item.label}
                </span>
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href={profile.resume}
              onClick={() => setMenuOpen(false)}
              data-cursor="hover"
              className="hidden shrink-0 items-center gap-1.5 rounded-full border border-edge px-4 py-2 text-[13px] whitespace-nowrap text-bone transition-colors duration-300 hover:border-signal hover:text-signal sm:inline-flex"
            >
              Résumé
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              data-cursor="hover"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-edge text-bone transition-colors duration-300 hover:border-signal hover:text-signal xl:hidden"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

      </motion.header>

      <AnimatePresence>{menuOpen ? <MobileMenu active={active} onNavigate={go} /> : null}</AnimatePresence>

    </>
  );
}

function MobileMenu({
  active,
  onNavigate,
}: {
  active: string;
  onNavigate: (item: { id: string; href?: string }) => void;
}) {
  return (
    <motion.div
      className="fixed inset-0 z-[190] flex flex-col bg-void pt-[72px] xl:hidden"
      initial={{ clipPath: "inset(0 0 100% 0)" }}
      animate={{ clipPath: "inset(0 0 0% 0)" }}
      exit={{ clipPath: "inset(0 0 100% 0)" }}
      transition={{ duration: 0.65, ease: [0.83, 0, 0.17, 1] }}
    >
      <nav className="u-container flex flex-1 flex-col justify-center gap-1" aria-label="Sections">
        {nav.map((item, index) => (
          <motion.button
            key={item.id}
            type="button"
            onClick={() => onNavigate(item)}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18 + index * 0.05, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="group flex items-baseline gap-4 border-b border-edge/60 py-4 text-left"
          >
            <span className="u-mono text-signal">{item.num}</span>
            <span
              className={cn(
                "u-display text-4xl transition-colors duration-300 sm:text-5xl",
                active === item.id ? "text-signal" : "text-bone",
              )}
            >
              {item.label}
            </span>
          </motion.button>
        ))}
      </nav>

      <motion.div
        className="u-container flex flex-wrap items-center gap-x-6 gap-y-2 pb-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        {socials.map((social) => (
          <a
            key={social.label}
            href={social.href}
            target="_blank"
            rel="noreferrer noopener"
            className="u-mono text-dim transition-colors hover:text-signal"
          >
            {social.label}
          </a>
        ))}
      </motion.div>
    </motion.div>
  );
}
