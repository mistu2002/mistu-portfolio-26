import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Ink } from "@/components/ui/ink";
import type { Project } from "@/sanity/lib/types";

const linkStyles =
  "inline-flex min-h-11 items-center font-semibold underline decoration-[#ffd23f] decoration-[3px] underline-offset-4 hover:text-sea";

export function CaseStudyHero({ project }: { project: Project }) {
  const tags = project.tags?.map((tag) => tag.trim()).join(", ");
  const links = [
    { href: project.behanceLink, label: "Behance" },
    { href: project.video, label: "Video" },
  ].filter((link) => link.href);

  return (
    <section className="container mx-auto px-6 pt-10 md:px-10 md:pt-16">
      <Link href="/#projects" className="inline-flex min-h-11 items-center gap-2 font-medium hover:text-sea">
        <ArrowLeft className="h-4 w-4" aria-hidden />
        Back to projects
      </Link>

      <div className="mt-6 grid items-end gap-x-16 gap-y-8 lg:grid-cols-[1.1fr_1fr]">
        <div>
          {project.date && <span className="year-tape">{new Date(project.date).getFullYear()}</span>}
          <h1 className="ink page-name">
            <Ink>{project.title.trim()}</Ink>
          </h1>
          {tags && (
            <p className="ink-tags">
              <Ink>{tags}</Ink>
            </p>
          )}
        </div>

        <div className="lg:pb-3">
          {project.description && (
            <p className="max-w-xl text-lg leading-relaxed text-foreground/80 md:text-xl">{project.description}</p>
          )}
          {(project.websiteLink || links.length > 0) && (
            <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-3">
              {project.websiteLink && (
                <a href={project.websiteLink} target="_blank" rel="noopener noreferrer" className="gouache-button">
                  View live
                </a>
              )}
              {links.map(({ href, label }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" className={linkStyles}>
                  {label}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>

      {project.video && (
        <div className="relative mt-12 aspect-video">
          <iframe
            src={getEmbedUrl(project.video)}
            title={`${project.title.trim()} video`}
            className="absolute inset-0 h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      )}
    </section>
  );
}

function getEmbedUrl(url: string): string {
  if (url.includes("youtube.com") || url.includes("youtu.be")) {
    const videoId = url.match(
      /(?:youtube\.com\/(?:[^/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?/\s]{11})/
    )?.[1];
    return `https://www.youtube.com/embed/${videoId}`;
  }
  if (url.includes("vimeo.com")) {
    const videoId = url.match(/vimeo\.com\/(\d+)/)?.[1];
    return `https://player.vimeo.com/video/${videoId}`;
  }
  return url;
}
