/** The ink font's capital I looks like "sl", so "UI" is unreadable; its l is a plain pen stroke. */
export const inked = (text: string) => text.replace(/I/g, "l");

/** Handwritten text. Screen readers get the real spelling. */
export function Ink({ children }: { children: string }) {
  return (
    <>
      <span className="sr-only">{children}</span>
      <span aria-hidden>{inked(children)}</span>
    </>
  );
}

/** Rough edges and uneven flow, so .ink text looks inked rather than typed. Rendered once, in the layout. */
export function InkFilter() {
  return (
    <svg aria-hidden width="0" height="0" className="absolute">
      <filter id="ink" x="-5%" y="-10%" width="110%" height="120%">
        <feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves="2" seed="3" result="grain" />
        <feDisplacementMap in="SourceGraphic" in2="grain" scale="1.6" result="rough" />
        <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="9" />
        <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1.4 0 0 0 0.32" result="flow" />
        <feComposite in="rough" in2="flow" operator="in" />
      </filter>
    </svg>
  );
}
