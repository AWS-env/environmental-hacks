"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import HeroClouds from "@/components/clouds/HeroClouds";
import ScrollClouds from "@/components/clouds/ScrollClouds";
import IntroGate from "@/components/intro/IntroGate";
import HeroCue from "@/components/motion/HeroCue";
import SmoothPage from "@/components/motion/SmoothPage";
import LandingFooter from "@/components/landing/LandingFooter";
import LandingScroll from "@/components/landing/LandingScroll";
import { useRouteTransition } from "@/components/transition/RouteTransition";

export default function Home() {
  const transition = useRouteTransition();

  return (
    <div className="min-h-screen bg-page text-ink selection:bg-accent selection:text-on-accent">
      {/* Sky backdrops painted underneath the hero tree */}
      <div aria-hidden="true" className="day-sky pointer-events-none fixed inset-0 dark:hidden" />
      <div aria-hidden="true" className="night-sky pointer-events-none fixed inset-0 hidden dark:block" />

      <IntroGate />

      {/* Glow Effects (night only) */}
      <div className="pointer-events-none fixed -top-40 -left-40 hidden h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl dark:block" />
      <div className="pointer-events-none fixed top-1/3 -right-40 hidden h-96 w-96 rounded-full bg-teal-500/10 blur-3xl dark:block" />

      {/* Smooth scrolling applies to everything inside */}
      <SmoothPage>
        {/* First screen: the tree (IntroGate) and clouds live here */}
        <div className="relative h-svh">
          <HeroClouds />
          <Link
            href="/home"
            onNavigate={(event) => transition?.intercept(event, "/home")}
            className="group absolute right-6 top-6 z-30 inline-flex items-center gap-4 rounded-full border border-[#16231e]/14 bg-[#f7f4ea]/72 px-5 py-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-[#16231e] shadow-[0_6px_22px_rgba(22,35,30,0.06)] backdrop-blur-xl transition-all hover:border-[#16231e]/30 hover:bg-[#fbf9f2]/92 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent dark:border-white/14 dark:bg-[#0e1920]/74 dark:text-[#f3f2ec] dark:shadow-[0_8px_28px_rgba(0,0,0,0.42)] dark:hover:border-[#dcbf84]/45 dark:hover:bg-[#14242c]/90 sm:text-[11px] md:right-10 md:top-9"
          >
            <span>Continue</span>
            <span
              aria-hidden="true"
              className="grid h-6 w-6 place-items-center rounded-full border border-[#16231e]/14 bg-white/45 transition-colors group-hover:border-[#0f4a3c]/40 group-hover:text-[#0f4a3c] dark:border-white/14 dark:bg-white/5 dark:group-hover:border-[#34d399]/45 dark:group-hover:text-[#34d399]"
            >
              <ArrowUpRight size={13} strokeWidth={1.8} />
            </span>
          </Link>
          <HeroCue />
        </div>

        {/* Shared below-hero container so the atmospheric veil and pixel-art
            cloud banks flow seamlessly from sections 01–05 into the footer in both themes. */}
        <div className="relative overflow-x-clip">
          <div aria-hidden="true" className="landing-scroll-veil pointer-events-none absolute inset-0" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <ScrollClouds />
          </div>

          <LandingScroll />
          <LandingFooter />
        </div>
      </SmoothPage>
    </div>
  );
}
