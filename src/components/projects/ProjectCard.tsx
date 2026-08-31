"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { categories, type Project } from "@/data/site";
import { availabilityLabel, availabilityTone } from "./Availability";
import { ProjectMedia } from "./ProjectMedia";
import { cn } from "@/lib/utils";

export function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  const category = categories.find((c) => c.id === project.category);

  return (
    <motion.div initial={false} className="h-full">
      <Link
        href={`/projects/${project.id}`}
        data-cursor="hover"
        className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-edge bg-ink transition-colors duration-500 hover:border-bone/25"
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden">
          <div className="absolute inset-0 transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]">
            <ProjectMedia
              project={project}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 30vw"
              priority={index < 3}
              artClass="[--art-scale:0.9]"
            />
          </div>
          <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent" />
          <span className="u-mono absolute top-3 left-3 rounded-full bg-void/70 px-2.5 py-1 text-[9px] text-ash backdrop-blur-sm">
            {category?.short}
          </span>
          <span className="absolute top-3 right-3 grid h-7 w-7 place-items-center rounded-full border border-edge bg-void/70 text-dim opacity-0 backdrop-blur-sm transition-all duration-500 group-hover:opacity-100 group-hover:text-signal">
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
          </span>
        </div>

        <div className="flex flex-1 flex-col p-5">
          <div className="flex items-start justify-between gap-3">
            <h3 className="u-display text-lg text-bone">{project.name}</h3>
            <span className="u-mono shrink-0 pt-1 text-dim">{project.year}</span>
          </div>
          <p className="mt-1.5 text-[13px] leading-snug text-ash">{project.subtitle}</p>

          <div className="mt-auto flex items-center justify-between gap-3 pt-5">
            <span className="flex items-center gap-2">
              <span className={cn("h-1.5 w-1.5 rounded-full", availabilityTone[project.availability.state])} />
              <span className="u-mono text-dim">{availabilityLabel(project.availability.state)}</span>
            </span>
            <span className="flex items-center gap-1.5">
              {project.stack.slice(0, 2).map((tech) => (
                <span key={tech} className="u-mono text-[9px] text-dim">
                  {tech}
                </span>
              ))}
            </span>
          </div>
        </div>

        <span
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-signal transition-transform duration-[650ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
        />
      </Link>
    </motion.div>
  );
}
