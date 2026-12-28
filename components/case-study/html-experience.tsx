"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

interface HtmlExperienceProps {
  html: string;
  title: string;
  liveLink?: string;
}

function buildDocument(html: string) {
  return /^\s*<!doctype/i.test(html) ? html : `<!doctype html>${html}`;
}

/** The whole project page: a slim header, then the experience fills the screen. */
export function HtmlExperience({ html, title, liveLink }: HtmlExperienceProps) {
  const frameRef = useRef<HTMLIFrameElement>(null);

  // Hand the keyboard to the experience, so arrow keys and Enter work at once.
  // Blur first: a frame focused before it loaded ignores a second focus().
  const focusFrame = () => {
    frameRef.current?.blur();
    frameRef.current?.focus({ preventScroll: true });
  };
  useEffect(focusFrame, []);

  return (
    // data-full-screen hides the site's menu, footer and background (globals.css).
    <article
      data-full-screen
      className="flex h-[100dvh] flex-col bg-background"
    >
      <h1 className="sr-only">{title}</h1>
      <header className="paper-bar flex h-16 shrink-0 items-center justify-between px-4 md:px-6">
        <Link href="/#projects" className="inline-flex min-h-11 items-center gap-2 pr-3 font-medium hover:text-sea">
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Back
        </Link>
        {liveLink && (
          <a
            href={liveLink}
            target="_blank"
            rel="noopener noreferrer"
            className="gouache-button gouache-button-small gap-1.5"
          >
            View live
            <ArrowUpRight className="h-5 w-5" strokeWidth={3} aria-hidden />
          </a>
        )}
      </header>
      {/* No allow-same-origin: the HTML must not reach this site's cookies,
          storage or the Studio session on the same domain. */}
      <iframe
        ref={frameRef}
        title={`${title.trim()} interactive case study`}
        srcDoc={buildDocument(html)}
        onLoad={focusFrame}
        allow="fullscreen"
        sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"
        className="block min-h-0 w-full flex-1 border-0 outline-none"
      />
    </article>
  );
}
