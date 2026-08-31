import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { alsoShipped, caseStudies } from "@/data/site";
import { ProjectBrowser } from "@/components/projects/ProjectBrowser";

export const metadata: Metadata = {
  title: "Projects",
  description: `${caseStudies.length} case studies by Pariansh Mahajan, across platform, infrastructure, AI, interactive work and tooling.`,
};

export default function ProjectsPage() {
  return (
    <div className="u-container pt-[96px] pb-20 md:pt-[132px] md:pb-24">
      <Link
        href="/"
        data-cursor="hover"
        className="group inline-flex items-center gap-2 text-[13px] text-dim transition-colors duration-300 hover:text-bone"
      >
        <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-500 group-hover:-translate-x-0.5" strokeWidth={1.75} />
        Back to index
      </Link>

      <header className="mt-6 border-b border-edge pb-8 md:mt-12 md:pb-10">
        <div className="mb-5 flex items-center gap-3">
          <span className="u-mono text-signal">04</span>
          <span className="h-px w-8 bg-signal/40" />
          <span className="u-mono text-dim">Archive</span>
        </div>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <h1 className="u-display u-fluid-section max-w-[18ch] text-bone lg:max-w-[14ch]">Everything, on the record.</h1>
          <p className="u-pretty u-fluid-body max-w-md leading-relaxed text-ash">
            {caseStudies.length} written up in full, {alsoShipped.length} more listed below. Platform,
            infrastructure, AI, interactive work and tooling. Search it or filter by layer.
          </p>
        </div>
      </header>

      <div className="mt-10">
        <ProjectBrowser />
      </div>
    </div>
  );
}
