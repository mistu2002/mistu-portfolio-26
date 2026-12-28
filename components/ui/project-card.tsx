import Image from "next/image";
import Link from "next/link";
import { Ink } from "@/components/ui/ink";
import { urlFor } from "@/sanity/lib/image";
import type { ProjectCard as ProjectCardType } from "@/sanity/lib/types";

/** A photo pegged to the wool line, with its name inked underneath. */
export function ProjectCard({ project }: { project: ProjectCardType }) {
  return (
    <Link href={`/project/${project.slug.current}`} className="hung-photo group">
      <span className="hung-print">
        <span className="work-photo-shadow" />
        <span className="work-photo">
          {project.coverImage?.asset && (
            <Image
              src={urlFor(project.coverImage).width(900).height(675).fit("crop").url()}
              alt=""
              width={900}
              height={675}
              sizes="(max-width: 767px) 76vw, 32vw"
            />
          )}
        </span>
        <span className="peg" />
        {project.date && <span className="year-tape on-photo">{new Date(project.date).getFullYear()}</span>}
      </span>
      <h3 className="ink mt-7 text-center text-4xl">
        <Ink>{project.title.trim()}</Ink>
      </h3>
    </Link>
  );
}
