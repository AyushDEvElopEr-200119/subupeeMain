"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Native modal dialog: focus trap, Escape and focus return come from the browser. */
export default function Dialog({ open, onClose, label, side, children }: { open: boolean; onClose: () => void; label: string; side?: boolean; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current!;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <dialog ref={ref} className={`dialog ${side ? "dialog-side" : ""}`} aria-label={label} data-lenis-prevent onClose={onClose} onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      {open && (
        <div className="dialog-body">
          <button type="button" className="round dialog-close" aria-label="Close" onClick={onClose}>
            <svg viewBox="0 0 16 16" width="16" aria-hidden="true"><path d="m3 3 10 10M13 3 3 13" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
          </button>
          {children}
        </div>
      )}
    </dialog>
  );
}
