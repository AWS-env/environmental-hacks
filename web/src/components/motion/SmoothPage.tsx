"use client";

import { useRef } from "react";
import type { ReactNode } from "react";
import { MOTION_OK, MOTION_REDUCED, ScrollSmoother, ScrollTrigger, gsap, revealOnScroll, useGSAP } from "./gsap";

/** Fraction of the indicator track the thumb fills (lusion.co keeps a minimum of 20%). */
const INDICATOR_THUMB = 0.22;
/** Seconds the indicator stays visible after scrolling stops. */
const INDICATOR_HIDE_AFTER = 0.8;

/**
 * Fades the hero tree out over the first screen, in step with the cloud banks parting. The tree
 * mounts later than this effect, so it reads the progress from the `--tree-away` CSS variable.
 */
function fadeTreeWithScroll() {
  gsap.to(document.documentElement, {
    "--tree-away": 1,
    ease: "none",
    scrollTrigger: { start: 0, end: () => window.innerHeight, scrub: true, invalidateOnRefresh: true },
  });
}

/**
 * Smooth-scroll shell plus every scroll-driven effect on the landing page.
 *
 * Everything lives in one effect on purpose: ScrollSmoother has to exist before any
 * ScrollTrigger is created, and React runs child effects before parent effects, so
 * splitting this across components would build the triggers against native scroll.
 *
 * Markup contract (data attributes on children):
 * - `data-scroll-cue`     hero cue (scroll-to-explore in light, Continue in dark); fades out over the first screen
 * - `data-scroll-target`  selector scrolled to smoothly when a cue button is clicked
 * - `data-cloud-part`     -1 or 1: slides off-screen that way (and swells) as the first screen scrolls away
 *                         (the hero tree fades and swells with it, via `--tree-away`)
 * - `data-scroll-cloud`   parallax factor for light-mode scroll cloud banks
 * - `data-reveal`         fades and rises in when it enters the viewport
 * - `data-speed` / `data-lag`  ScrollSmoother parallax and trailing effects
 *
 * Reduced motion keeps native scrolling and skips the animations.
 */
export default function SmoothPage({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;
      const q = gsap.utils.selector(root);
      const cues = q("[data-scroll-cue]") as HTMLElement[];
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        const smoother = ScrollSmoother.create({
          wrapper: "#smooth-wrapper",
          content: "#smooth-content",
          smooth: 1.4,
          effects: true,
          ignoreMobileResize: true,
        });

        revealOnScroll(q("[data-reveal]"), "top 92%");

        // The hero's cloud banks part to either side, as if the camera were flying through them.
        q("[data-cloud-part]").forEach((el) => {
          const dir = Number(el.dataset.cloudPart);
          gsap.to(el, {
            xPercent: dir * 30,
            scale: 1.08,
            transformOrigin: dir < 0 ? "left center" : "right center",
            ease: "none",
            scrollTrigger: { start: 0, end: () => window.innerHeight, scrub: true, invalidateOnRefresh: true },
          });
        });

        // Subtle vertical depth parallax for the scroll-framing cloud banks.
        q("[data-scroll-cloud]").forEach((el) => {
          const factor = Number(el.dataset.scrollCloud) || -0.05;
          const shift = Math.round(factor * 680);
          gsap.fromTo(
            el,
            { y: -shift * 0.5 },
            {
              y: shift * 0.5,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
                invalidateOnRefresh: true,
              },
            },
          );
        });

        fadeTreeWithScroll();

        const cleanups: Array<() => void> = [];
        if (cues.length > 0) {
          gsap.to(q("[data-cross]"), {
            rotation: 90,
            duration: 3,
            ease: "power2.inOut",
            repeat: -1,
            repeatDelay: 1,
            stagger: 0.15,
            transformOrigin: "50% 50%",
          });

          const ticks = q("[data-cue-tick]");
          if (ticks.length > 0) {
            gsap.fromTo(
              ticks,
              { yPercent: -120 },
              { yPercent: 220, duration: 1.5, ease: "power2.inOut", repeat: -1, repeatDelay: 0.35 },
            );
          }

          cues.forEach((cue) => {
            gsap.to(cue, {
              autoAlpha: 0,
              y: -48,
              ease: "none",
              scrollTrigger: { start: 0, end: () => window.innerHeight * 0.45, scrub: true, invalidateOnRefresh: true },
            });

            const target = cue.dataset.scrollTarget;
            if (target) {
              const onClick = () => smoother.scrollTo(target, true, "top 40px");
              cue.addEventListener("click", onClick);
              cleanups.push(() => cue.removeEventListener("click", onClick));
            }
          });
        }

        // Thin progress bar on the right edge; shows while scrolling, hides shortly after.
        const indicator = q("[data-scroll-indicator]")[0] as HTMLElement | undefined;
        const thumb = q("[data-scroll-thumb]")[0] as HTMLElement | undefined;
        if (indicator && thumb) {
          const setY = gsap.quickSetter(thumb, "y", "px");
          const fadeOut = gsap.delayedCall(INDICATOR_HIDE_AFTER, () => {
            gsap.to(indicator, { opacity: 0, duration: 0.5, ease: "power2.out", overwrite: "auto" });
          });
          fadeOut.pause();
          ScrollTrigger.create({
            start: 0,
            end: "max",
            onUpdate: (self) => {
              setY(self.progress * (indicator.clientHeight - thumb.clientHeight));
              gsap.to(indicator, { opacity: 1, duration: 0.25, overwrite: "auto" });
              fadeOut.restart(true);
            },
          });
        }

        // Switching light/dark swaps the scroll content height; refresh ScrollTrigger bounds.
        const themeObserver = new MutationObserver(() => {
          requestAnimationFrame(() => ScrollTrigger.refresh());
        });
        themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

        // Web fonts change line breaks and heights; trigger positions must follow.
        document.fonts?.ready.then(() => ScrollTrigger.refresh());

        // matchMedia only reverts gsap objects, so listeners and the smoother are cleaned up here.
        return () => {
          themeObserver.disconnect();
          cleanups.forEach((fn) => fn());
          smoother.kill();
        };
      });

      // Reduced motion: no smoothing and no animations, just the browser's own scrolling.
      mm.add(MOTION_REDUCED, () => {
        gsap.set(q("[data-scroll-indicator]"), { display: "none" });
        fadeTreeWithScroll();
        const cleanups: Array<() => void> = [];
        cues.forEach((cue) => {
          const target = cue.dataset.scrollTarget;
          if (target) {
            const onClick = () => document.querySelector(target)?.scrollIntoView({ behavior: "auto" });
            cue.addEventListener("click", onClick);
            cleanups.push(() => cue.removeEventListener("click", onClick));
          }
        });
        return () => cleanups.forEach((fn) => fn());
      });

      return () => mm.revert();
    },
    { scope: rootRef },
  );

  return (
    <div ref={rootRef}>
      <div
        data-scroll-indicator
        aria-hidden="true"
        className="pointer-events-none fixed right-2 top-[calc(50%-5rem)] z-40 h-40 w-[3px] rounded-full bg-line opacity-0"
      >
        <div
          data-scroll-thumb
          className="w-full rounded-full bg-accent-strong"
          style={{ height: `${INDICATOR_THUMB * 100}%` }}
        />
      </div>
      <div id="smooth-wrapper">
        <div id="smooth-content">{children}</div>
      </div>
    </div>
  );
}
