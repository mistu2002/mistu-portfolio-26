"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Volume2, VolumeX } from "lucide-react";
import { Ink, inked } from "@/components/ui/ink";
import { urlFor } from "@/sanity/lib/image";
import { createPaperSound } from "@/lib/paper-sound";
import type { DialMove } from "@/lib/work-dial";
import type { ProjectCard } from "@/sanity/lib/types";

const MIN_SLOTS = 24; // projects repeat around the wheel until it is full
const SWING = 58; // degrees between one preview and the next
const NOTCHES = 2; // faint rustles per project
const MENU_BOTTOM = 100;
const STACKED_BELOW = 860;
const DRAG_THRESHOLD = 6;
const REMEMBER_KEY = "work-dial-project";

const mod = (n: number, m: number) => ((n % m) + m) % m;
const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));
/** Shortest way round from a to b on a loop */
const gap = (from: number, to: number, loop: number) => {
  const d = mod(to - from, loop);
  return d > loop / 2 ? d - loop : d;
};

const tagsOf = (p: ProjectCard) => p.tags?.slice(0, 3).map((tag) => tag.trim()).join(", ");

export function WorkDial({ projects }: { projects: ProjectCard[] }) {
  const count = projects.length;
  const slots = count * Math.max(1, Math.ceil(MIN_SLOTS / count));

  const stageRef = useRef<HTMLElement>(null);
  const wheelRef = useRef<HTMLDivElement>(null);
  const slotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const previewRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const sound = useRef<ReturnType<typeof createPaperSound> | null>(null);
  const wake = useRef<() => void>(() => {});
  // Positions count projects: 0 is the first, 1.5 is halfway from the second to the third.
  const dial = useRef({ at: 0, target: 0, speed: 0, held: false, radius: 700, swing: 1000, thumb: 120, spacing: 170 });

  const [active, setActive] = useState(0);
  const [soundOn, setSoundOn] = useState(false);

  const turnBy = useCallback((amount: number) => {
    dial.current.target = Math.round(dial.current.target) + amount;
    wake.current();
  }, []);
  const turnTo = useCallback(
    (index: number) => turnBy(gap(Math.round(dial.current.target), index, count)),
    [count, turnBy]
  );

  // The spring that turns the dial, and everything that follows it
  useEffect(() => {
    const d = dial.current;
    const stage = stageRef.current;
    if (!stage || !count) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let last = 0;
    let shown = 0;
    let notch = 0;

    const paint = () => {
      const slotAngle = 360 / slots;
      if (wheelRef.current) wheelRef.current.style.transform = `rotate(${-d.at * slotAngle}deg)`;

      slotRefs.current.forEach((slot, i) => {
        if (!slot) return;
        const near = Math.max(0, 1 - Math.abs(gap(d.at, i, slots)));
        slot.style.transform = `rotate(${i * slotAngle}deg) translateY(${-d.radius}px) scale(${1 + near * 0.26})`;
      });

      previewRefs.current.forEach((preview, i) => {
        if (!preview) return;
        const away = gap(d.at, i, count);
        const far = Math.min(Math.abs(away), 1);
        // Slow near the middle, then it flies off
        const turn = Math.sign(away) * (0.7 * far + 0.3 * far ** 3) * SWING;
        const rad = (turn * Math.PI) / 180;
        const x = Math.sin(rad) * d.swing;
        const y = (1 - Math.cos(rad)) * d.swing;
        preview.style.transform = `translate(${x}px, ${y}px) rotate(${turn}deg) scale(${1 - far * 0.4})`;
        preview.style.opacity = String(clamp((0.92 - far) / 0.3, 0, 1));
        preview.style.zIndex = String(Math.round((1 - far) * 10));
      });

      const front = Math.round(d.at);
      const newNotch = Math.round(d.at * NOTCHES);
      if (front !== shown) {
        setActive(mod(front, count));
        shown = front;
        sound.current?.turn();
      } else if (newNotch !== notch) sound.current?.brush();
      notch = newNotch;
    };

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.032);
      last = now;
      if (!d.held) {
        d.speed += (-95 * (d.at - d.target) - 15.5 * d.speed) * dt;
        d.at += d.speed * dt;
      }
      const resting = !d.held && Math.abs(d.at - d.target) < 0.0005 && Math.abs(d.speed) < 0.002;
      if (resting) {
        d.at = d.target;
        d.speed = 0;
      }
      paint();
      frame = resting ? 0 : requestAnimationFrame(tick);
    };

    wake.current = () => {
      if (calm && !d.held) {
        d.at = d.target;
        paint();
      } else if (!frame) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };

    const measure = () => {
      const { width, height } = stage.getBoundingClientRect();
      const stacked = width < STACKED_BELOW;
      d.thumb = clamp(Math.min(width * 0.2, height * 0.15), 74, 140);
      d.spacing = d.thumb * 1.4;
      d.radius = (d.spacing * slots) / (2 * Math.PI);
      const dialTop = height - clamp(height * 0.2, 118, 200);

      // Largest preview that fits between the menu and the dial
      const titleSize = clamp(Math.min(width * 0.12, height * 0.075), 38, 72);
      const nameGap = clamp(height * 0.038, 24, 36); // the tilted name climbs towards the picture
      const textHeight = stacked ? titleSize * 1.4 + 38 + nameGap : 0; // the name and its tags
      const room = dialTop - MENU_BOTTOM - textHeight - (stacked ? 30 : 16);
      const sideRoom = stacked ? 14 : 60;
      // Wide screens caption the print on its own paper border
      const caption = stacked ? 0 : clamp(height * 0.092, 60, 96);
      // Phones have height to spare, so the picture grows taller there
      const ratio = stacked ? clamp((width - 2 * sideRoom) / room, 1.12, 1.4) : 1.66;
      const previewWidth = Math.min((room - caption) * ratio, width - 2 * sideRoom);
      const previewHeight = previewWidth / ratio + caption;
      const previewY = MENU_BOTTOM + 6 + room / 2;
      d.swing = dialTop + d.radius - previewY;

      const set = (name: string, value: number) => stage.style.setProperty(name, `${value}px`);
      set("--thumb", d.thumb);
      set("--dial-r", d.radius);
      set("--dial-top", dialTop);
      set("--preview-w", previewWidth);
      set("--preview-h", previewHeight);
      set("--preview-y", previewY);
      set("--title-size", titleSize);
      set("--caption", caption);
      set("--text-top", previewY + previewHeight / 2 + nameGap);
      paint();
    };

    // Come back to the project you opened; otherwise arrive with a turn of the dial.
    const seen = projects.findIndex((p) => p.slug.current === sessionStorage.getItem(REMEMBER_KEY));
    d.target = Math.max(seen, 0);
    d.at = seen >= 0 || calm ? d.target : -3;
    d.speed = 0;
    shown = Math.round(d.at);
    setActive(mod(shown, count));
    measure();
    wake.current();

    const resize = new ResizeObserver(measure);
    resize.observe(stage);
    const onMove = (e: Event) => {
      if ((e as CustomEvent<DialMove>).detail === "first") turnTo(0);
      else if (!calm) turnBy(count);
    };
    window.addEventListener("work-dial", onMove);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("work-dial", onMove);
    };
  }, [count, projects, slots, turnBy, turnTo]);

  // Scroll, drag, swipe and arrow keys
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const d = dial.current;
    let start: { x: number; y: number; at: number; id: number } | null = null;
    let dragged = false;
    let lastAt = 0;
    let lastTime = 0;
    let velocity = 0;
    let wheelFrom: number | null = null;
    let wheelTimer = 0;

    const wheel = (e: WheelEvent) => {
      if (e.ctrlKey) return;
      e.preventDefault();
      const amount = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      wheelFrom ??= Math.round(d.target);
      d.target += clamp((amount * (e.deltaMode === 1 ? 33 : 1)) / 170, -1, 1);
      wake.current();
      window.clearTimeout(wheelTimer);
      wheelTimer = window.setTimeout(() => {
        // Land on a project, leaning the way you were scrolling
        const moved = d.target - (wheelFrom ?? d.target);
        d.target = Math.round(d.target + Math.sign(moved) * 0.28);
        wheelFrom = null;
        wake.current();
      }, 110);
    };

    const down = (e: PointerEvent) => {
      if (e.button !== 0) return;
      start = { x: e.clientX, y: e.clientY, at: d.at, id: e.pointerId };
      dragged = false;
      velocity = 0;
      lastAt = d.at;
      lastTime = e.timeStamp;
    };
    const move = (e: PointerEvent) => {
      if (!start || e.pointerId !== start.id) return;
      const dx = e.clientX - start.x;
      const dy = e.clientY - start.y;
      // Swiping up or left both bring the next project
      const travel = Math.abs(dx) > Math.abs(dy) ? dx : dy;
      if (!dragged) {
        if (Math.abs(travel) < DRAG_THRESHOLD) return;
        dragged = true;
        d.held = true;
        stage.setPointerCapture(start.id);
        stage.dataset.dragging = "";
      }
      d.at = start.at - travel / (d.spacing * 1.15);
      const dt = Math.max(e.timeStamp - lastTime, 1) / 1000;
      velocity = velocity * 0.7 + ((d.at - lastAt) * 0.3) / dt;
      lastAt = d.at;
      lastTime = e.timeStamp;
      wake.current();
    };
    const up = (e: PointerEvent) => {
      if (!start || e.pointerId !== start.id) return;
      start = null;
      delete stage.dataset.dragging;
      if (!dragged) return;
      d.held = false;
      d.speed = e.timeStamp - lastTime > 90 ? 0 : clamp(velocity, -14, 14);
      d.target = Math.round(d.at + d.speed * 0.2);
      wake.current();
    };
    // A drag that ends on a preview must not open it.
    const click = (e: MouseEvent) => {
      if (!dragged) return;
      e.preventDefault();
      e.stopPropagation();
      dragged = false;
    };
    const key = (e: KeyboardEvent) => {
      if (document.querySelector("dialog[open]") || e.altKey || e.metaKey || e.ctrlKey) return;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") turnBy(1);
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp") turnBy(-1);
    };

    stage.addEventListener("wheel", wheel, { passive: false });
    stage.addEventListener("pointerdown", down);
    stage.addEventListener("pointermove", move);
    stage.addEventListener("pointerup", up);
    stage.addEventListener("pointercancel", up);
    stage.addEventListener("click", click, true);
    window.addEventListener("keydown", key);
    return () => {
      window.clearTimeout(wheelTimer);
      stage.removeEventListener("wheel", wheel);
      stage.removeEventListener("pointerdown", down);
      stage.removeEventListener("pointermove", move);
      stage.removeEventListener("pointerup", up);
      stage.removeEventListener("pointercancel", up);
      stage.removeEventListener("click", click, true);
      window.removeEventListener("keydown", key);
    };
  }, [turnBy]);

  useEffect(() => () => sound.current?.close(), []);

  const toggleSound = () => {
    if (sound.current) {
      sound.current.close();
      sound.current = null;
    } else {
      sound.current = createPaperSound();
      sound.current.turn();
    }
    setSoundOn(!!sound.current);
  };

  const project = projects[active];
  if (!project) return null;

  const remember = (p: ProjectCard) => sessionStorage.setItem(REMEMBER_KEY, p.slug.current);
  const name = project.title.trim();
  const tags = tagsOf(project);

  return (
    <section ref={stageRef} className="work" aria-label="Projects">
      <div className="work-wash" aria-hidden />

      <div className="work-dial" aria-hidden>
        <div ref={wheelRef} className="work-dial-wheel">
          <div className="work-yarn" />
          {Array.from({ length: slots }, (_, i) => {
            const p = projects[i % count];
            return (
              <div
                key={i}
                ref={(el) => {
                  slotRefs.current[i] = el;
                }}
                className="work-slot"
                onClick={() => turnBy(gap(Math.round(dial.current.target), i, slots))}
              >
                <span className="work-photo-shadow" />
                <span className="work-photo">
                  {p.coverImage?.asset && (
                    // Tiny and already sized by Sanity, so next/image adds nothing here
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={urlFor(p.coverImage).width(320).height(240).fit("crop").auto("format").url()}
                      alt=""
                      draggable={false}
                    />
                  )}
                </span>
                <span className="work-peg" />
              </div>
            );
          })}
        </div>
      </div>

      {projects.map((p, i) => (
        <Link
          key={p._id}
          ref={(el) => {
            previewRefs.current[i] = el;
          }}
          href={`/project/${p.slug.current}`}
          className="work-preview"
          data-active={i === active || undefined}
          aria-label={`Open ${p.title.trim()}`}
          draggable={false}
          onFocus={(e) => e.currentTarget.matches(":focus-visible") && turnTo(i)}
          onClick={() => remember(p)}
        >
          <span className="work-shadow" />
          <span className="work-paper">
            <span className="work-art">
              {p.coverImage?.asset && (
                <Image
                  src={urlFor(p.coverImage).width(1500).height(1000).fit("crop").url()}
                  alt=""
                  fill
                  sizes="(max-width: 1023px) 95vw, 65vw"
                  priority={i === 0}
                  loading={i === 0 ? undefined : "eager"}
                  draggable={false}
                />
              )}
            </span>
            <span className="work-caption" aria-hidden>
              <span className="ink" style={{ "--letters": p.title.trim().length } as React.CSSProperties}>
                <span className="work-word">{inked(p.title.trim())}</span>
              </span>
              {p.tags && <span className="ink-tags">{inked(tagsOf(p) ?? "")}</span>}
            </span>
          </span>
          {p.date && <span className="year-tape on-photo">{new Date(p.date).getFullYear()}</span>}
          <span className="work-open" aria-hidden>
            <ArrowUpRight />
          </span>
        </Link>
      ))}

      <div key={`title-${project._id}`} className="work-title" aria-live="polite">
        <h2 className="ink" aria-label={name} style={{ "--letters": name.length } as React.CSSProperties}>
          {name.split(" ").map((word, i) => (
            <span key={i} aria-hidden className="work-word" style={{ animationDelay: `${120 + i * 260}ms` }}>
              {inked(word)}{" "}
            </span>
          ))}
        </h2>
        {tags && (
          <p className="ink-tags">
            <Ink>{tags}</Ink>
          </p>
        )}
      </div>

      <button
        type="button"
        className="sound-toggle"
        aria-pressed={soundOn}
        aria-label="Paper sound"
        title={soundOn ? "Sound on" : "Sound off"}
        onClick={toggleSound}
      >
        {soundOn ? <Volume2 aria-hidden /> : <VolumeX aria-hidden />}
      </button>
    </section>
  );
}
