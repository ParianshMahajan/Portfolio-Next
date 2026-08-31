"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Search, X } from "lucide-react";
import { alsoShipped, caseStudies, categories, type ProjectCategory } from "@/data/site";
import { ProjectCard } from "./ProjectCard";
import { useMounted, useReducedMotion } from "@/hooks/useMediaFlags";
import { cn } from "@/lib/utils";

const ALL = "all";

export function ProjectBrowser() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<ProjectCategory | typeof ALL>(ALL);
  const reduced = useReducedMotion();
  const mounted = useMounted();
  const animate = mounted && !reduced;

  const counts = useMemo(() => {
    const map = new Map<string, number>();
    caseStudies.forEach((p) => map.set(p.category, (map.get(p.category) ?? 0) + 1));
    return map;
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return caseStudies.filter((project) => {
      if (filter !== ALL && project.category !== filter) return false;
      if (!q) return true;
      return [
        project.name,
        project.subtitle,
        project.org ?? "",
        project.availability.state,
        project.year,
        categories.find((c) => c.id === project.category)?.label ?? "",
        ...project.stack,
      ]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [query, filter]);

  return (
    <div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-1.5">
          <Pill label="All" value={ALL} active={filter} onSelect={setFilter} count={caseStudies.length} />
          {/* A category with nothing in it is not a filter, it is a dead end. */}
          {categories
            .filter((category) => (counts.get(category.id) ?? 0) > 0)
            .map((category) => (
            <Pill
              key={category.id}
              label={category.label}
              value={category.id}
              active={filter}
              onSelect={setFilter}
              count={counts.get(category.id) ?? 0}
            />
          ))}
        </div>

        <label className="group relative flex w-full items-center gap-2.5 rounded-full border border-edge bg-ink px-4 py-2.5 transition-colors duration-300 focus-within:border-signal/60 lg:w-72">
          <Search className="h-3.5 w-3.5 shrink-0 text-dim transition-colors group-focus-within:text-signal" strokeWidth={1.75} />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search projects, stack, year"
            aria-label="Search projects"
            className="w-full bg-transparent text-[13px] text-bone outline-none placeholder:text-dim"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              data-cursor="hover"
              className="shrink-0 text-dim transition-colors hover:text-bone"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          ) : null}
        </label>
      </div>

      <div className="mt-4 flex items-center justify-between border-b border-edge pb-4">
        <span className="u-mono text-dim">
          {results.length} case {results.length === 1 ? "study" : "studies"}
        </span>
        <span className="u-mono hidden text-dim md:inline">Select to open</span>
      </div>

      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence>
          {results.map((project, i) => (
            <motion.li
              key={project.id}
              layout={animate}
              initial={animate ? { opacity: 0, y: 14 } : false}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <ProjectCard project={project} index={i} />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      {query.trim() === "" && filter === ALL ? <AlsoShipped /> : null}

      {results.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-edge py-16 text-center">
          <p className="u-display text-xl text-bone">Nothing matches that.</p>
          <p className="mt-2 text-[13px] text-dim">Try a different term, or clear the filter.</p>
        </div>
      ) : null}
    </div>
  );
}

/** Smaller builds. Named and dated, with no page pretending to be a case study. */
function AlsoShipped() {
  return (
    <section className="mt-16 md:mt-20">
      <div className="flex items-end justify-between border-b border-edge pb-4">
        <div>
          <span className="u-mono text-signal">Also shipped</span>
          <p className="u-pretty mt-2 max-w-lg text-[13.5px] leading-relaxed text-dim">
            Smaller builds and event tooling. Listed for completeness rather than written up.
          </p>
        </div>
        <span className="u-mono shrink-0 text-dim">{alsoShipped.length}</span>
      </div>

      <ul className="mt-2">
        {alsoShipped.map((project) => (
          <li
            key={project.id}
            className="flex flex-col gap-1.5 border-b border-edge/60 py-4 sm:flex-row sm:items-baseline sm:gap-5"
          >
            <span className="u-mono w-12 shrink-0 text-dim">{project.year}</span>
            <span className="flex-1">
              <span className="text-[15px] text-bone">{project.name}</span>
              <span className="mt-0.5 block text-[13px] text-ash sm:mt-1">{project.subtitle}</span>
            </span>
            <span className="flex shrink-0 flex-wrap items-center gap-x-3 gap-y-1 sm:max-w-[16rem] sm:justify-end">
              {project.stack.slice(0, 3).map((tech) => (
                <span key={tech} className="u-mono text-[9px] text-dim">
                  {tech}
                </span>
              ))}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Pill<T extends string>({
  label,
  value,
  active,
  onSelect,
  count,
}: {
  label: string;
  value: T;
  active: T;
  onSelect: (value: T) => void;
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
        "flex items-center gap-2 rounded-full border px-3.5 py-2 text-[12px] transition-colors duration-300",
        isActive ? "border-bone bg-bone text-void" : "border-edge text-ash hover:border-bone/30 hover:text-bone",
      )}
    >
      {label}
      <span className={cn("u-mono text-[9px]", isActive ? "text-void/55" : "text-dim")}>{count}</span>
    </button>
  );
}
