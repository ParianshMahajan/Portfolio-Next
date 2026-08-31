import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { caseStudies, categories } from "@/data/site";
import { ProjectRail } from "@/components/projects/ProjectRail";
import { ProjectMedia } from "@/components/projects/ProjectMedia";
import { Availability, availabilityLabel, availabilityTone } from "@/components/projects/Availability";
import { Reveal } from "@/components/primitives/Reveal";
import { RichText } from "@/components/primitives/RichText";

export function generateStaticParams() {
  return caseStudies.map((project) => ({ id: project.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const project = caseStudies.find((p) => p.id === id);
  if (!project) return { title: "Project not found" };
  return { title: project.name, description: project.blurb };
}

export default async function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const index = caseStudies.findIndex((p) => p.id === id);
  if (index === -1) notFound();

  const project = caseStudies[index];
  const category = categories.find((c) => c.id === project.category);
  const previous = caseStudies[index - 1];
  const next = caseStudies[index + 1];

  return (
    <div className="u-container pt-[96px] pb-16 md:pt-[128px] md:pb-20">
      <div className="flex flex-col gap-12 lg:grid lg:grid-cols-12 lg:gap-12">
        <aside className="order-2 border-t border-edge pt-8 lg:order-1 lg:col-span-3 lg:border-0 lg:pt-0">
          <ProjectRail activeId={project.id} />
        </aside>

        <article className="order-1 lg:order-2 lg:col-span-9">
          <Link
            href="/projects"
            data-cursor="hover"
            className="group inline-flex items-center gap-2 text-[13px] text-dim transition-colors duration-300 hover:text-bone"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-500 group-hover:-translate-x-0.5" strokeWidth={1.75} />
            All projects
          </Link>

          <Reveal className="mt-6">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-edge bg-slab">
              <ProjectMedia
                project={project}
                sizes="(max-width: 1024px) 100vw, 70vw"
                priority
                artClass="[--art-scale:0.8] sm:[--art-scale:1.05] lg:[--art-scale:1.4]"
              />
            </div>
          </Reveal>

          <header className="mt-8">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="u-mono rounded-full border border-edge px-2.5 py-1 text-[9px] text-ash">
                {category?.label}
              </span>
              <span className="u-mono text-dim">{project.year}</span>
              <span className="flex items-center gap-1.5">
                <span className={`h-1.5 w-1.5 rounded-full ${availabilityTone[project.availability.state]}`} />
                <span className="u-mono text-dim">{availabilityLabel(project.availability.state)}</span>
              </span>
              {project.org ? <span className="u-mono text-dim">· {project.org}</span> : null}
            </div>

            <h1 className="u-display u-fluid-section mt-4 text-bone md:mt-5">{project.name}</h1>
            <p className="u-fluid-body mt-2 text-signal">{project.subtitle}</p>
          </header>

          <div className="mt-10 grid gap-10 md:grid-cols-12">
            <div className="md:col-span-7">
              <p className="u-pretty u-fluid-lead leading-relaxed text-bone/90">{project.blurb}</p>

              {project.architecture ? (
                <>
                  <h2 className="u-mono mt-10 flex items-center gap-3 border-b border-edge pb-3 text-dim">
                    <span className="text-signal">01</span> Architecture
                  </h2>
                  <ul className="mt-5 space-y-3">
                    {project.architecture.map((point) => (
                      <li key={point} className="u-fluid-body flex gap-3 leading-relaxed text-ash">
                        <span className="mt-2.5 h-px w-3.5 shrink-0 bg-signal" />
                        <RichText text={point} className="u-pretty" />
                      </li>
                    ))}
                  </ul>
                </>
              ) : null}

              <h2 className="u-mono mt-10 flex items-center gap-3 border-b border-edge pb-3 text-dim">
                <span className="text-signal">{project.architecture ? "02" : "01"}</span> What is in it
              </h2>
              <ul className="mt-5 space-y-3">
                {project.highlights.map((point) => (
                  <li key={point} className="u-fluid-body flex gap-3 leading-relaxed text-ash">
                    <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-dim" />
                    <RichText text={point} className="u-pretty" />
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-5">
              <div className="lg:sticky lg:top-[88px]">
                <h2 className="u-mono border-b border-edge pb-3 text-dim">Numbers</h2>
                <dl className="mt-4 grid gap-px overflow-hidden rounded-xl border border-edge bg-edge">
                  {project.metrics.map((metric) => (
                    <div key={metric.label} className="flex items-baseline justify-between gap-4 bg-ink px-4 py-3.5">
                      <dd className="u-display text-lg whitespace-nowrap text-bone">{metric.value}</dd>
                      <dt className="text-right text-[11px] leading-tight text-dim">{metric.label}</dt>
                    </div>
                  ))}
                </dl>

                <h2 className="u-mono mt-8 border-b border-edge pb-3 text-dim">Stack</h2>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span key={tech} className="u-mono rounded-full bg-raise px-2.5 py-1.5 text-[9px] text-ash">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-8">
                  <Availability project={project} />
                </div>
              </div>
            </div>
          </div>

          <nav className="mt-16 grid gap-3 border-t border-edge pt-8 sm:grid-cols-2" aria-label="Project navigation">
            {previous ? (
              <Link
                href={`/projects/${previous.id}`}
                data-cursor="hover"
                className="group rounded-xl border border-edge p-5 transition-colors duration-500 hover:border-bone/25"
              >
                <span className="u-mono flex items-center gap-2 text-dim">
                  <ArrowLeft className="h-3 w-3 transition-transform duration-500 group-hover:-translate-x-0.5" />
                  Previous
                </span>
                <span className="u-display mt-2.5 block text-lg text-bone">{previous.name}</span>
                <span className="mt-1 block text-[13px] text-ash">{previous.subtitle}</span>
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link
                href={`/projects/${next.id}`}
                data-cursor="hover"
                className="group rounded-xl border border-edge p-5 text-right transition-colors duration-500 hover:border-bone/25"
              >
                <span className="u-mono flex items-center justify-end gap-2 text-dim">
                  Next
                  <ArrowRight className="h-3 w-3 transition-transform duration-500 group-hover:translate-x-0.5" />
                </span>
                <span className="u-display mt-2.5 block text-lg text-bone">{next.name}</span>
                <span className="mt-1 block text-[13px] text-ash">{next.subtitle}</span>
              </Link>
            ) : null}
          </nav>
        </article>
      </div>
    </div>
  );
}
