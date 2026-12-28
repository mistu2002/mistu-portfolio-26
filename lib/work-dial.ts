import type { ProjectCard } from "@/sanity/lib/types";
import { urlFor } from "@/sanity/lib/image";

/** One stop on the dial: a project, or the card about Mistu. */
export interface DialCard {
  id: string;
  /** A #hash opens a drawer; anything else is a page */
  href: string;
  label: string;
  title: string;
  tags?: string;
  year?: number;
  image?: string;
  thumb?: string;
  /** Which part of the image to keep when it is cropped */
  focus?: string;
}

export const aboutCard: DialCard = {
  id: "about",
  href: "#about",
  label: "About Suchismita Das",
  title: "Suchismita Das",
  tags: "Product/Visual Designer",
  image: "/suchismita.webp",
  thumb: "/suchismita-small.webp",
  focus: "50% 20%",
};

export const projectCard = (p: ProjectCard): DialCard => {
  const title = p.title.trim();
  const cover = p.coverImage?.asset && p.coverImage;
  return {
    id: p._id,
    href: `/project/${p.slug.current}`,
    label: `Open ${title}`,
    title,
    tags: p.tags?.slice(0, 3).map((tag) => tag.trim()).join(", "),
    year: p.date ? new Date(p.date).getFullYear() : undefined,
    image: cover && urlFor(cover).width(1500).height(1000).fit("crop").url(),
    thumb: cover && urlFor(cover).width(320).height(240).fit("crop").auto("format").url(),
  };
};

/** Lets the menu turn the dial without the two knowing about each other. */
export type DialMove = "first" | "work";

export const moveDial = (move: DialMove) =>
  window.dispatchEvent(new CustomEvent("work-dial", { detail: move }));
