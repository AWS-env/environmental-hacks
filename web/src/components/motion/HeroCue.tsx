"use client";

const CORNERS = ["left-0 top-0", "right-0 top-0", "bottom-0 left-0", "bottom-0 right-0"];

function CornerCrosses() {
  return (
    <>
      {CORNERS.map((pos) => (
        <span key={pos} data-cross aria-hidden="true" className={`absolute h-2.5 w-2.5 ${pos}`}>
          <span className="absolute left-0 top-1/2 h-px w-full bg-current" />
          <span className="absolute left-1/2 top-0 h-full w-px bg-current" />
        </span>
      ))}
    </>
  );
}

/**
 * Hero bottom "SCROLL TO EXPLORE" cue framed by four corner crosses with an
 * animated hairline tick below. Clicking smoothly scrolls to `#purpose`.
 * Works in both light and dark modes; SmoothPage animates the `data-*` hooks.
 */
export default function HeroCue() {
  return (
    <button
      type="button"
      data-scroll-cue
      data-scroll-target="#purpose"
      className="group absolute bottom-8 left-1/2 z-30 -translate-x-1/2 cursor-pointer px-8 py-4 font-mono text-[10px] font-medium uppercase tracking-[0.28em] text-ink-2 transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent sm:bottom-10 sm:px-10 sm:py-5 sm:text-[11px]"
    >
      <CornerCrosses />
      <span className="flex flex-col items-center gap-3.5">
        <span>Scroll to explore</span>
        <span aria-hidden="true" className="relative block h-7 w-px overflow-hidden bg-ink/20 dark:bg-white/20">
          <span data-cue-tick className="absolute inset-x-0 top-0 block h-3 bg-ink-2 dark:bg-[#dcbf84]" />
        </span>
      </span>
    </button>
  );
}
