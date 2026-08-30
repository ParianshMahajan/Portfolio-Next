"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { stackGroups } from "@/data/site";
import { SectionHeader } from "@/components/primitives/SectionHeader";
import { Marquee } from "@/components/primitives/Marquee";
import { Reveal } from "@/components/primitives/Reveal";
import { cn } from "@/lib/utils";

type Chip = { name: string; icon?: string; group: string };

const ALL = "all";

/**
 * These marks are drawn in white for dark UIs. Everything else in the set was
 * drawn for light backgrounds. Each gets the plate it needs to stay legible.
 */
const LIGHT_ARTWORK = new Set(["nextjs", "expressjs", "kafka", "sql", "threejs", "git", "golang"]);

const isLightArtwork = (icon: string) => LIGHT_ARTWORK.has(icon.split("/").pop()!.replace(".svg", ""));

export function Stack() {
  const chips = useMemo<Chip[]>(
    () => stackGroups.flatMap((group) => group.items.map((item) => ({ ...item, group: group.id }))),
    [],
  );
  const marqueeIcons = useMemo(() => chips.filter((chip) => chip.icon), [chips]);
  const [filter, setFilter] = useState<string>(ALL);

  const rowA = marqueeIcons.filter((_, i) => i % 2 === 0);
  const rowB = marqueeIcons.filter((_, i) => i % 2 === 1);

  return (
    <section id="stack" className="relative scroll-mt-20 py-24 md:py-36">
      <div className="u-container">
        <SectionHeader
          num="04"
          label="Stack"
          title="Tools, held to the job."
          lead="Chosen for what the problem needed, not for what looked good on a slide. Filter by layer."
        />
      </div>

      {/* Texture band — the whole toolkit drifting past in monochrome */}
      <div className="mt-14 space-y-4 border-y border-edge py-8 md:mt-20">
        <Marquee duration={54} fade>
          {rowA.map((chip, index) => (
            <IconTile key={`${chip.name}-${index}`} chip={chip} />
          ))}
        </Marquee>
        <Marquee duration={62} direction="right" fade>
          {rowB.map((chip, index) => (
            <IconTile key={`${chip.name}-${index}`} chip={chip} />
          ))}
        </Marquee>
      </div>

      <div className="u-container mt-14 md:mt-20">
        <Reveal>
          <div className="flex flex-wrap items-center gap-2">
            <FilterPill label="Everything" value={ALL} active={filter} onSelect={setFilter} count={chips.length} />
            {stackGroups.map((group) => (
              <FilterPill
                key={group.id}
                label={group.label}
                value={group.id}
                active={filter}
                onSelect={setFilter}
                count={group.items.length}
              />
            ))}
          </div>
        </Reveal>

        <motion.ul layout className="mt-10 flex flex-wrap gap-2.5 md:gap-3">
          {chips.map((chip) => {
            const muted = filter !== ALL && chip.group !== filter;
            return (
              <motion.li
                layout
                key={`${chip.group}-${chip.name}`}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className={cn(
                  "group flex items-center gap-2.5 rounded-full border px-4 py-2.5 transition-all duration-500",
                  muted
                    ? "border-edge/50 text-dim opacity-40 grayscale"
                    : "border-edge text-bone opacity-100 hover:border-signal/60 hover:bg-raise",
                )}
                data-cursor="hover"
              >
                {chip.icon ? (
                  <span
                    className={cn(
                      "grid h-5 w-5 shrink-0 place-items-center rounded-[6px]",
                      isLightArtwork(chip.icon) ? "border border-edge bg-raise" : "bg-bone",
                    )}
                  >
                    <span className="relative h-3.5 w-3.5">
                      <Image src={chip.icon} alt="" fill sizes="16px" className="object-contain" />
                    </span>
                  </span>
                ) : (
                  <span className="grid h-5 w-5 shrink-0 place-items-center rounded-[6px] border border-edge">
                    <span className="h-1 w-1 rounded-full bg-signal" />
                  </span>
                )}
                <span className="text-[13px] whitespace-nowrap">{chip.name}</span>
              </motion.li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
}

function FilterPill({
  label,
  value,
  active,
  onSelect,
  count,
}: {
  label: string;
  value: string;
  active: string;
  onSelect: (value: string) => void;
  count: number;
}) {
  const isActive = active === value;
  return (
    <button
      type="button"
      onClick={() => onSelect(value)}
      data-cursor="hover"
      aria-pressed={isActive}
      className={cn(
        "relative rounded-full px-4 py-2 text-[13px] transition-colors duration-300",
        isActive ? "text-void" : "text-ash hover:text-bone",
      )}
    >
      {isActive ? (
        <motion.span layoutId="stack-filter" className="absolute inset-0 rounded-full bg-bone" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
      ) : (
        <span className="absolute inset-0 rounded-full border border-edge" />
      )}
      <span className="relative z-10 flex items-center gap-2">
        {label}
        <span className={cn("u-mono text-[9px]", isActive ? "text-void/60" : "text-dim")}>{count}</span>
      </span>
    </button>
  );
}

function IconTile({ chip }: { chip: Chip }) {
  return (
    <span className="group mx-3 flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-edge bg-ink md:mx-4 md:h-20 md:w-20">
      <span className="relative h-7 w-7 md:h-8 md:w-8">
        <Image
          src={chip.icon as string}
          alt={chip.name}
          fill
          sizes="32px"
          className="object-contain opacity-45 brightness-0 invert transition-all duration-500 group-hover:opacity-100 group-hover:brightness-100 group-hover:invert-0"
        />
      </span>
    </span>
  );
}
