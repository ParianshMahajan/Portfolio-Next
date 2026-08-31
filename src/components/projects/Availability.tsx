import { ArrowUpRight, CodeXml } from "lucide-react";
import type { Project } from "@/data/site";
import { cn } from "@/lib/utils";

const LABEL: Record<Project["availability"]["state"], string> = {
  live: "Live",
  seasonal: "Seasonal",
  event: "Event only",
  internal: "Internal",
  competition: "Hackathon build",
  building: "In build",
  offline: "Not deployed",
};

export const availabilityTone: Record<Project["availability"]["state"], string> = {
  live: "bg-signal",
  seasonal: "bg-amber-400/80",
  event: "bg-amber-400/80",
  internal: "bg-bone/45",
  competition: "bg-bone/45",
  building: "bg-bone/45",
  offline: "bg-dim",
};

export const availabilityLabel = (state: Project["availability"]["state"]) => LABEL[state];

/**
 * Deployment state, stated plainly for every project. Most of this work is
 * society or company infrastructure that is only ever up for a season, an event
 * or an internal team, so "no link" needs a reason rather than a blank.
 */
export function Availability({ project }: { project: Project }) {
  const { state, note } = project.availability;
  const isLive = state === "live" && Boolean(project.href);

  return (
    <div>
      <h2 className="u-mono border-b border-edge pb-3 text-dim">Availability</h2>

      {isLive ? (
        <a
          href={project.href}
          target="_blank"
          rel="noreferrer noopener"
          data-cursor="hover"
          className="group mt-4 flex items-center justify-between gap-3 rounded-xl border border-signal/45 bg-signal/[0.07] px-4 py-3.5 transition-colors duration-300 hover:border-signal hover:bg-signal/[0.14]"
        >
          <span>
            <span className="u-mono block text-signal">Live</span>
            <span className="mt-1 block text-[13.5px] break-all text-bone">{project.hrefLabel}</span>
          </span>
          <ArrowUpRight className="h-4 w-4 shrink-0 text-signal transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      ) : (
        <div className="mt-4 rounded-xl border border-edge px-4 py-3.5">
          <span className="u-mono flex items-center gap-2 text-dim">
            <span className={cn("h-1.5 w-1.5 rounded-full", availabilityTone[state])} />
            {LABEL[state]}
          </span>
          <span className="u-pretty mt-2 block text-[13.5px] leading-relaxed text-ash">{note}</span>
          {project.href ? (
            <a
              href={project.href}
              target="_blank"
              rel="noreferrer noopener"
              data-cursor="hover"
              className="mt-3 inline-flex items-center gap-1.5 text-[13px] text-dim transition-colors duration-300 hover:text-bone"
            >
              <span className="u-link-underline break-all">{project.hrefLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
            </a>
          ) : null}
        </div>
      )}

      {project.repo ? (
        <a
          href={project.repo}
          target="_blank"
          rel="noreferrer noopener"
          data-cursor="hover"
          className="group mt-3 flex items-center justify-between gap-3 rounded-xl border border-edge px-4 py-3.5 transition-colors duration-300 hover:border-bone/35"
        >
          <span className="flex items-center gap-2.5">
            <CodeXml className="h-4 w-4 text-dim" strokeWidth={1.75} />
            <span className="text-[13.5px] text-bone">Source on GitHub</span>
          </span>
          <ArrowUpRight className="h-4 w-4 shrink-0 text-dim transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      ) : null}
    </div>
  );
}
