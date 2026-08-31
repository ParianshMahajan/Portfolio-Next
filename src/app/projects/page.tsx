import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { archiveProjects } from "@/data/site";
import { ProjectBrowser } from "@/components/projects/ProjectBrowser";

export const metadata: Metadata = {
  title: "Projects",
  description: `All ${archiveProjects.length} projects by Pariansh Mahajan, across platform, infrastructure, AI, interactive, tooling and events.`,
};

export default function ProjectsPage() {
  return (
    <div className="u-container pt-[104px] pb-24 md:pt-[132px]">
      <Link
        href="/"
        data-cursor="hover"
        className="group inline-flex items-center gap-2 text-[13px] text-dim transition-colors duration-300 hover:text-bone"
      >
        <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-500 group-hover:-translate-x-0.5" strokeWidth={1.75} />
        Back to index
      </Link>

      <header className="mt-8 border-b border-edge pb-10 md:mt-12">
        <div className="mb-5 flex items-center gap-3">
          <span className="u-mono text-signal">04</span>
          <span className="h-px w-8 bg-signal/40" />
          <span className="u-mono text-dim">Archive</span>
        </div>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h1 className="u-display u-fluid-section max-w-[14ch] text-bone">Everything, on the record.</h1>
          <p className="u-pretty max-w-md text-[15px] leading-relaxed text-ash">
            {archiveProjects.length} builds across platform, infrastructure, AI, interactive work, tooling and events.
            Search it or filter by layer.
          </p>
        </div>
      </header>

      <div className="mt-10">
        <ProjectBrowser />
      </div>
    </div>
  );
}
