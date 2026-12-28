/** Lets the menu turn the dial without the two knowing about each other. */
export type DialMove = "first" | "spin";

export const moveDial = (move: DialMove) =>
  window.dispatchEvent(new CustomEvent("work-dial", { detail: move }));
