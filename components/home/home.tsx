"use client";

import { useMemo } from "react";
import { AboutContent } from "@/components/home/about-content";
import { ContactContent } from "@/components/home/contact-content";
import { WorkDial } from "@/components/home/work-dial";
import { PaperDrawer } from "@/components/ui/paper-drawer";
import { aboutCard, projectCard } from "@/lib/work-dial";
import { useHash } from "@/lib/use-hash";
import type { ProjectCard } from "@/sanity/lib/types";

const closeDrawer = () => {
  window.history.replaceState(null, "", "/");
  window.dispatchEvent(new Event("hashchange"));
};

/** One screen, no scroll: the dial of work, with drawers opened by #about and #contact. */
export function Home({ projects }: { projects: ProjectCard[] }) {
  const hash = useHash();
  const cards = useMemo(() => [aboutCard, ...projects.map(projectCard)], [projects]);

  return (
    <div data-one-screen>
      <h1 className="sr-only">Suchismita Das, Product/Visual Designer: selected work</h1>
      <WorkDial cards={cards} />
      <PaperDrawer open={hash === "#about"} onClose={closeDrawer} label="About Mistu">
        <AboutContent />
      </PaperDrawer>
      <PaperDrawer open={hash === "#contact"} onClose={closeDrawer} label="Contact">
        <ContactContent />
      </PaperDrawer>
    </div>
  );
}
