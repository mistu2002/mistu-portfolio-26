"use client";

import { useEffect, useRef, useState } from "react";

interface HtmlExperienceProps {
  html: string;
  title: string;
}

const HEIGHT_MESSAGE = "html-experience:height";
const MEASURE_MESSAGE = "html-experience:measure";
const DEFAULT_HEIGHT = 800;
// Stops runaway growth if the content sizes itself with vh units.
const MAX_HEIGHT = 40000;

// Runs inside the frame. The page can't measure a sandboxed document, so the
// document reports its own height.
const RESIZE_SCRIPT = `<script>
(function () {
  function report() {
    var height = Math.max(
      document.documentElement.getBoundingClientRect().height,
      document.body.getBoundingClientRect().height
    );
    parent.postMessage({ type: "${HEIGHT_MESSAGE}", height: Math.ceil(height) }, "*");
  }
  var observer = new ResizeObserver(report);
  observer.observe(document.documentElement);
  observer.observe(document.body);
  addEventListener("load", report);
  addEventListener("message", function (event) {
    if (event.source === parent && event.data === "${MEASURE_MESSAGE}") report();
  });
})();
</script>`;

function buildDocument(html: string) {
  const doctype = /^\s*<!doctype/i.test(html) ? "" : "<!doctype html>";
  return `${doctype}${html}${RESIZE_SCRIPT}`;
}

export function HtmlExperience({ html, title }: HtmlExperienceProps) {
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(DEFAULT_HEIGHT);

  useEffect(() => {
    function handleMessage(event: MessageEvent) {
      if (event.source !== frameRef.current?.contentWindow) return;
      if (event.data?.type !== HEIGHT_MESSAGE) return;

      const next = Number(event.data.height);
      if (Number.isFinite(next) && next > 0) {
        setHeight(Math.min(next, MAX_HEIGHT));
      }
    }

    window.addEventListener("message", handleMessage);
    // The frame may have loaded, and reported, before this listener existed.
    frameRef.current?.contentWindow?.postMessage(MEASURE_MESSAGE, "*");

    return () => window.removeEventListener("message", handleMessage);
  }, []);

  return (
    <section className="py-16 md:py-24">
      {/* No allow-same-origin: the HTML must not reach this site's cookies,
          storage or the Studio session on the same domain. */}
      <iframe
        ref={frameRef}
        title={`${title.trim()} interactive case study`}
        srcDoc={buildDocument(html)}
        sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"
        className="block w-full border-0"
        style={{ height }}
      />
    </section>
  );
}
