import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download, ExternalLink } from "lucide-react";
import { profile } from "@/data/site";
import { ResumeDoc } from "./ResumeDoc";

export const metadata: Metadata = {
  title: "Résumé",
  description:
    "The one page résumé of Pariansh Mahajan: experience at Amazon, projects, achievements and the full technical breakdown. Read it in the browser or download the PDF.",
  alternates: { canonical: "/resume" },
  openGraph: {
    type: "profile",
    url: "/resume",
    title: "Résumé, Pariansh Mahajan",
    description: "Experience, projects, achievements and the full technical breakdown, on one page.",
  },
};

export default function ResumePage() {
  return (
    <div className="u-container pt-[88px] pb-10 md:pt-[104px] md:pb-14">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <div className="flex items-baseline gap-4">
          <Link
            href="/"
            data-cursor="hover"
            className="group inline-flex items-center gap-2 text-[13px] text-dim transition-colors duration-300 hover:text-bone"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-500 group-hover:-translate-x-0.5" strokeWidth={1.75} />
            Back to index
          </Link>
          <h1 className="u-mono text-dim">Résumé, one page</h1>
        </div>

        <div className="flex items-center gap-5">
          <a
            href={profile.resumeFile}
            target="_blank"
            rel="noreferrer noopener"
            data-cursor="hover"
            className="inline-flex items-center gap-2 text-[13px] text-ash transition-colors duration-300 hover:text-signal"
          >
            <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} />
            Open in a tab
          </a>
          <a
            href={profile.resumeFile}
            download
            data-cursor="hover"
            className="inline-flex items-center gap-2 text-[13px] text-ash transition-colors duration-300 hover:text-signal"
          >
            <Download className="h-3.5 w-3.5" strokeWidth={1.75} />
            Download
          </a>
        </div>
      </div>

      {/* No scroll reveal here on purpose: the document is the page, so it has
          to be on screen the moment you arrive. */}
      <ResumeDoc file={profile.resumeFile} label="Résumé of Pariansh Mahajan" />
    </div>
  );
}
