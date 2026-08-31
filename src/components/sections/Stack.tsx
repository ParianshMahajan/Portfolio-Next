"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { stackGroups } from "@/data/site";
import { SectionHeader } from "@/components/primitives/SectionHeader";
import { Marquee } from "@/components/primitives/Marquee";
import { Reveal } from "@/components/primitives/Reveal";
import { cn } from "@/lib/utils";
import { DotPlate, IconPlate } from "@/components/primitives/IconPlate";

type Chip = { name: string; icon?: string; group: string };

const ALL = "all";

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
    <section id="stack" className="relative scroll-mt-20 py-14 md:py-24">
      <div className="u-container">
        <SectionHeader
          num="05"
          label="Stack"
          title="Tools, held to the job."
          lead="Chosen for what the problem needed. Filter by layer to see where each one actually gets used."
        />
      </div>

      {/* Texture band — the whole toolkit drifting past in monochrome */}
      <div className="mt-10 space-y-3 border-y border-edge py-6 md:mt-14">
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

      <div className="u-container mt-10 md:mt-14">
        <Reveal>
          <div className="flex flex-wrap items-center gap-2">
            <FilterPill label="All" value={ALL} active={filter} onSelect={setFilter} count={chips.length} />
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

        <p aria-live="polite" className="u-mono mt-6 text-dim">
          {filter === ALL
            ? `${chips.length} tools across ${stackGroups.length} layers`
            : `${chips.filter((c) => c.group === filter).length} in ${stackGroups.find((g) => g.id === filter)?.label}`}
        </p>

        <motion.ul layout className="mt-5 flex flex-wrap gap-2.5">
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
                    ? "border-transparent bg-transparent text-dim/70 opacity-30 saturate-0"
                    : filter === ALL
                      ? "border-edge bg-raise/70 text-bone hover:border-bone/35"
                      : "border-signal/55 bg-signal/[0.09] text-bone shadow-[0_0_0_1px_rgba(255,77,31,0.12)]",
                )}
                data-cursor="hover"
              >
                {chip.icon ? (
                  <IconPlate src={chip.icon} muted={muted} />
                ) : (
                  <DotPlate muted={muted} />
                )}
                <span className="text-[14px] whitespace-nowrap">{chip.name}</span>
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
        "flex items-center gap-2 rounded-full border px-4 py-2.5 text-[13.5px] transition-all duration-300",
        isActive
          ? "border-signal bg-signal text-void shadow-[0_0_26px_-6px_rgba(255,77,31,0.65)]"
          : "border-edge text-ash hover:border-bone/35 hover:text-bone",
      )}
    >
      {label}
      <span className={cn("u-mono text-[9.5px]", isActive ? "text-void/60" : "text-dim")}>{count}</span>
    </button>
  );
}

function IconTile({ chip }: { chip: Chip }) {
  return (
    <span className="mx-2.5 flex md:mx-3">
      <IconPlate src={chip.icon as string} alt={chip.name} size="lg" className="transition-transform duration-500 hover:scale-105" />
    </span>
  );
}
