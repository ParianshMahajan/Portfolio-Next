"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { caseStudies, categories, type Project } from "@/data/site";
import { availabilityTone } from "./Availability";
import { cn } from "@/lib/utils";

/**
 * Sidebar index on a project page. Every project stays one click away, so you
 * can walk the whole archive without going back to the listing.
 */
export function ProjectRail({ activeId }: { activeId: string }) {
  const activeRef = useRef<HTMLAnchorElement>(null);
  const paneRef = useRef<HTMLDivElement>(null);
  /**
   * Only take the wheel away from the page when the rail actually has somewhere
   * to scroll. A short rail that still swallowed the wheel just felt broken.
   */
  const [scrollable, setScrollable] = useState(false);

  const measure = useCallback(() => {
    const pane = paneRef.current;
    if (pane) setScrollable(pane.scrollHeight - pane.clientHeight > 4);
  }, []);

  useEffect(() => {
    measure();
    const pane = paneRef.current;
    if (!pane) return;
    const observer = new ResizeObserver(measure);
    observer.observe(pane);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  useEffect(() => {
    activeRef.current?.scrollIntoView({ block: "nearest" });
  }, [activeId]);

  const grouped = categories
    .map((category) => ({
      category,
      items: caseStudies.filter((p) => p.category === category.id),
    }))
    .filter((group) => group.items.length > 0);

  return (
    <nav aria-label="All projects" className="lg:sticky lg:top-[88px]">
      <div className="mb-4 flex items-center justify-between border-b border-edge pb-3">
        <span className="u-mono text-dim">Browse all projects</span>
        <span className="u-mono text-dim">{caseStudies.length}</span>
      </div>
      <div
        ref={paneRef}
        {...(scrollable ? { "data-lenis-prevent": "" } : {})}
        className="overscroll-contain lg:max-h-[calc(100vh-150px)] lg:overflow-y-auto lg:pr-2"
      >
        {grouped.map(({ category, items }) => (
          <div key={category.id} className="mb-5">
            <span className="u-mono mb-2 block text-[9px] text-signal">{category.label}</span>
            <ul className="space-y-px">
              {items.map((project) => (
                <li key={project.id}>
                  <RailLink project={project} active={project.id === activeId} ref={project.id === activeId ? activeRef : undefined} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </nav>
  );
}

function RailLink({
  project,
  active,
  ref,
}: {
  project: Project;
  active: boolean;
  ref?: React.Ref<HTMLAnchorElement>;
}) {
  return (
    <Link
      ref={ref}
      href={`/projects/${project.id}`}
      data-cursor="hover"
      aria-current={active ? "page" : undefined}
      className={cn(
        "group flex items-center gap-2.5 rounded-md px-2.5 py-2 transition-colors duration-300",
        active ? "bg-raise text-bone" : "text-dim hover:bg-raise/60 hover:text-ash",
      )}
    >
      <span className={cn("h-1 w-1 shrink-0 rounded-full", active ? "bg-signal" : availabilityTone[project.availability.state])} />
      <span className="flex-1 truncate text-[12.5px]">{project.name}</span>
      <span className="u-mono shrink-0 text-[9px] opacity-60">{project.year}</span>
    </Link>
  );
}
