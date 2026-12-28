import { getProjects } from "@/app/_actions/sanity.actions";
import { ProjectCard } from "@/components/ui/project-card";

export async function RelatedProjects({ currentSlug }: { currentSlug: string }) {
  const projects = (await getProjects()).filter((p) => p.slug.current !== currentSlug).slice(0, 3);
  if (projects.length === 0) return null;

  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-6 md:px-10">
        <h2 className="painted text-4xl md:text-6xl">More projects</h2>
      </div>
      <div className="washing-line" tabIndex={0} role="group" aria-label="More projects">
        <ul>
          {projects.map((project) => (
            <li key={project._id}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
