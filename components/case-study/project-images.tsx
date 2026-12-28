"use client";

import Image, { type ImageLoader } from "next/image";
import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { urlFor } from "@/sanity/lib/image";
import type { SanityImage } from "@/sanity/lib/types";

/** The size is in the file name: <id>-1844x8274.png */
function sizeOf(image: SanityImage) {
  const [, width, height] = image.asset?.url?.match(/-(\d+)x(\d+)\./) ?? [];
  return { width: Number(width) || 1920, height: Number(height) || 1080 };
}

/** Sanity resizes these itself; sending such tall images through Next as well took a minute. */
const fromSanity =
  (image: SanityImage): ImageLoader =>
  ({ width, quality }) =>
    urlFor(image).width(width).fit("max").quality(quality ?? 85).auto("format").url();

/** Each image is a sheet of paper pegged to a line of wool. Click one to see it larger. */
export function ProjectImages({ images }: { images: SanityImage[] }) {
  const [selected, setSelected] = useState<SanityImage | null>(null);
  const lightbox = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (selected) lightbox.current?.showModal();
  }, [selected]);

  return (
    <section className="space-y-16 pb-8 pt-10 md:pt-14">
      {images.map((image, index) => (
        <figure key={index}>
          <div className="wool-line" />
          <button type="button" className="hung-sheet" onClick={() => setSelected(image)} aria-label="View larger">
            <span className="peg" />
            <span className="peg" />
            <Image
              loader={fromSanity(image)}
              src={image.asset?.url ?? ""}
              alt={image.alt || ""}
              {...sizeOf(image)}
              className="h-auto w-full"
              sizes="(max-width: 1300px) 92vw, 1200px"
              priority={index === 0}
            />
          </button>
          {image.caption && (
            <figcaption className="mt-6 px-6 text-center text-muted-foreground">{image.caption}</figcaption>
          )}
        </figure>
      ))}

      <dialog ref={lightbox} className="lightbox" aria-label="Larger image" onClose={() => setSelected(null)}>
        <button type="button" className="paper-drawer-close" aria-label="Close" onClick={() => lightbox.current?.close()}>
          <X aria-hidden />
        </button>
        {selected && (
          <Image
            loader={fromSanity(selected)}
            src={selected.asset?.url ?? ""}
            sizes="(max-width: 767px) 680px, 94vw"
            quality={90}
            alt={selected.alt || ""}
            {...sizeOf(selected)}
            className="mx-auto h-auto w-[max(94%,680px)] max-w-none md:w-[94%]"
          />
        )}
      </dialog>
    </section>
  );
}
