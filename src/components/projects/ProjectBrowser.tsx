"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Search, X } from "lucide-react";
import { archiveProjects, categories, type ProjectCategory } from "@/data/site";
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
    archiveProjects.forEach((p) => map.set(p.category, (map.get(p.category) ?? 0) + 1));
    return map;
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return archiveProjects.filter((project) => {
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
          <Pill label="All" value={ALL} active={filter} onSelect={setFilter} count={archiveProjects.length} />
          {categories.map((category) => (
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
          {results.length} {results.length === 1 ? "project" : "projects"}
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

      {results.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-edge py-16 text-center">
          <p className="u-display text-xl text-bone">Nothing matches that.</p>
          <p className="mt-2 text-[13px] text-dim">Try a different term, or clear the filter.</p>
        </div>
      ) : null}
    </div>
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
