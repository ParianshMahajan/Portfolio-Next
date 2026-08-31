"use client";

import Image from "next/image";
import { ProjectVisual } from "@/components/visuals/ProjectVisual";
import type { Project } from "@/data/site";
import { cn } from "@/lib/utils";

/** A real screenshot where one exists, otherwise the project's own artwork. */
export function ProjectMedia({
  project,
  sizes,
  priority,
  className,
  artClass,
}: {
  project: Project;
  sizes: string;
  priority?: boolean;
  className?: string;
  artClass?: string;
}) {
  if (project.image) {
    return (
      <Image
        src={project.image}
        alt={`${project.name}, ${project.subtitle}`}
        fill
        sizes={sizes}
        priority={priority}
        className={cn("object-cover object-top", className)}
      />
    );
  }
  return <ProjectVisual id={project.id} className={artClass} />;
}
