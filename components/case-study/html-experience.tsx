"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface HtmlExperienceProps {
  html: string;
  title: string;
  liveLink?: string;
}

const linkStyles =
  "inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white";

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
      className="flex h-[100dvh] flex-col bg-foreground text-background"
    >
      <h1 className="sr-only">{title}</h1>
      <header className="flex h-14 shrink-0 items-center justify-between px-2 md:px-4">
        <Link href="/#projects" className={cn(linkStyles, "hover:bg-white/10")}>
          <ArrowLeft className="h-4 w-4" aria-hidden />
          Back
        </Link>
        {liveLink && (
          <a
            href={liveLink}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(linkStyles, "bg-white text-foreground hover:bg-white/85")}
          >
            View live
            <ArrowUpRight className="h-4 w-4" aria-hidden />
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
