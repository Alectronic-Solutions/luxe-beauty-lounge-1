"use client";

import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useFocusTrap } from "@/lib/useFocusTrap";

const DEFAULT_MESSAGE =
  "This is a demo salon, so nothing was sent. On a working site, the front desk would confirm your appointment within one business day.";

export function ThankYouModal({
  open,
  onClose,
  title = "That is all we need",
  message = DEFAULT_MESSAGE,
}: {
  open: boolean;
  onClose: () => void;
  title?: string;
  message?: string;
}) {
  const panelRef = useRef<HTMLDivElement>(null);

  // Trap focus inside the dialog and restore it to the trigger on close.
  useFocusTrap(panelRef, open, onClose);

  // Lock scroll
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[200] bg-plum/70 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden
          />

          {/* Panel */}
          <motion.div
            key="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            initial={{ opacity: 0, scale: 0.93, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 8 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[201] flex items-center justify-center p-6 pointer-events-none"
          >
            <div
              ref={panelRef}
              tabIndex={-1}
              className="pointer-events-auto w-full max-w-md p-8 sm:p-10 text-left relative outline-none"
              style={{
                background: "#FBF8FB",
                boxShadow: "0 32px 80px rgba(28,11,46,0.35)",
              }}
            >
              {/* Close */}
              <button
                onClick={onClose}
                aria-label="Close"
                className="absolute top-3 right-3 w-11 h-11 flex items-center justify-center text-charcoal hover:text-charcoal transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-gold rounded-full"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                  <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </button>

              <h2 id="modal-title" className="font-display text-plum leading-tight" style={{ fontSize: "clamp(1.75rem, 4vw, 2.25rem)" }}>
                {title}
              </h2>

              <p className="font-body text-charcoal mt-4 leading-relaxed text-lg">
                {message}
              </p>

              <button
                onClick={onClose}
                className="mt-8 btn-primary px-8 py-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum"
              >
                Close
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
