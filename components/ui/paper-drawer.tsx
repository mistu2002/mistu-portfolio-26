"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { paperSound } from "@/lib/paper-sound";

interface PaperDrawerProps {
  open: boolean;
  onClose: () => void;
  label: string;
  children: React.ReactNode;
}

/** A torn sheet of paper that slides in from the right. */
export function PaperDrawer({ open, onClose, label, children }: PaperDrawerProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open) {
      if (!dialog.open) dialog.showModal();
      paperSound.play("slide");
      const frame = requestAnimationFrame(() => (dialog.dataset.open = ""));
      return () => cancelAnimationFrame(frame);
    }
    // Let it slide away before it closes.
    delete dialog.dataset.open;
    const timer = window.setTimeout(() => dialog.close(), 450);
    return () => window.clearTimeout(timer);
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      className="paper-drawer"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="paper-drawer-sheet">
        <button type="button" onClick={onClose} className="paper-drawer-close" aria-label="Close">
          <X aria-hidden />
        </button>
        {/* Focus starts on the content, so it can be scrolled with the keyboard */}
        <div className="paper-drawer-scroll" tabIndex={-1} ref={(el) => el?.setAttribute("autofocus", "")}>{children}</div>
      </div>
    </dialog>
  );
}
