"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Check, ChevronRight, LayoutGrid, Settings, Target } from "lucide-react";
import { useRouteTransition } from "@/components/transition/RouteTransition";

const PIPELINE_STEPS = [
  { label: "Collect", icon: Settings },
  { label: "Detect", icon: Target },
  { label: "Validate", icon: Check },
  { label: "Report", icon: LayoutGrid },
] as const;

const TAXONOMY_CATEGORIES = [
  {
    code: "A / 01",
    title: "Code efficiency",
    description: "Loops, allocations, data structures and resource handling.",
  },
  {
    code: "B / 02",
    title: "Data & network",
    description: "Queries, API work, serialization and background jobs.",
  },
  {
    code: "C / 03",
    title: "Frontend & CI",
    description: "Builds, browser performance and pipeline efficiency.",
  },
  {
    code: "D / 04",
    title: "Infrastructure",
    description: "Observability, tests and LLM runtime operations.",
  },
] as const;

function SectionDivider() {
  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-[960px] py-2">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-[#16231e]/15 to-transparent dark:via-white/14" />
      <span className="absolute left-0 top-1/2 -translate-y-1/2 font-mono text-[10px] leading-none text-[#16231e]/30 dark:text-white/25">
        +
      </span>
      <span className="absolute right-0 top-1/2 -translate-y-1/2 font-mono text-[10px] leading-none text-[#16231e]/30 dark:text-white/25">
        +
      </span>
    </div>
  );
}

function PillAction({ href, children }: { href: string; children: React.ReactNode }) {
  const transition = useRouteTransition();
  return (
    <Link
      href={href}
      onNavigate={(event) => transition?.intercept(event, href)}
      className="group inline-flex items-center gap-3.5 rounded-full border border-[#16231e]/14 bg-[#f7f4ea]/78 px-5 py-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[#16231e] shadow-[0_6px_22px_rgba(22,35,30,0.05)] backdrop-blur-md transition-all duration-200 hover:-translate-y-px hover:border-[#16231e]/30 hover:bg-[#fbf9f2]/92 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent dark:border-white/14 dark:bg-[#0e1920]/74 dark:text-[#f3f2ec] dark:shadow-[0_8px_28px_rgba(0,0,0,0.38)] dark:hover:border-[#dcbf84]/45 dark:hover:bg-[#14242c]/88 sm:text-[11px]"
    >
      <span>{children}</span>
      <span
        aria-hidden="true"
        className="grid h-6 w-6 place-items-center rounded-full border border-[#16231e]/14 bg-white/45 text-[#16231e]/80 transition-colors group-hover:border-[#0f4a3c]/40 group-hover:text-[#0f4a3c] dark:border-white/14 dark:bg-white/5 dark:text-[#d7e2e4] dark:group-hover:border-[#34d399]/45 dark:group-hover:text-[#34d399]"
      >
        <ArrowUpRight size={13} strokeWidth={1.8} />
      </span>
    </Link>
  );
}

/** Stippled wave-area chart illustration for Energy. */
function EnergyChartSvg() {
  const points = "4,44 20,40 36,36 52,32 68,26 84,30 100,24 116,28 132,20 148,16 164,13 180,19 196,24";
  const area = `4,50 ${points} 196,50`;
  return (
    <svg
      viewBox="0 0 200 54"
      className="mx-auto h-14 w-full max-w-[200px] text-[#4f675f] dark:text-[#84bda6]"
      aria-hidden="true"
    >
      <defs>
        <pattern id="energy-dots" width="4" height="4" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="0.8" fill="currentColor" fillOpacity="0.45" />
        </pattern>
      </defs>
      <polygon points={area} fill="url(#energy-dots)" />
      <polyline
        points={points}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeOpacity="0.72"
      />
      <line x1="4" y1="50" x2="196" y2="50" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1" />
    </svg>
  );
}

/** Dotted vertical bar chart illustration for Carbon. */
function CarbonChartSvg() {
  const heights = [14, 24, 34, 28, 38, 30, 22, 16];
  return (
    <svg
      viewBox="0 0 200 54"
      className="mx-auto h-14 w-full max-w-[200px] text-[#4f675f] dark:text-[#84bda6]"
      aria-hidden="true"
    >
      <defs>
        <pattern id="carbon-dots" width="4" height="4" patternUnits="userSpaceOnUse">
          <rect x="0.8" y="0.8" width="1.8" height="1.8" fill="currentColor" fillOpacity="0.4" />
        </pattern>
      </defs>
      {heights.map((h, i) => {
        const x = 16 + i * 22;
        const y = 50 - h;
        return (
          <rect
            key={i}
            x={x}
            y={y}
            width="15"
            height={h}
            rx="1.5"
            fill="url(#carbon-dots)"
            stroke="currentColor"
            strokeOpacity="0.52"
            strokeWidth="0.9"
          />
        );
      })}
      <line x1="8" y1="50" x2="192" y2="50" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1" />
    </svg>
  );
}

/** Layered horizontal dotted stream bars for Water. */
function WaterChartSvg() {
  const rows = [
    { y: 12, segs: [[14, 42], [62, 54], [122, 62]] },
    { y: 20, segs: [[26, 60], [92, 46], [144, 34]] },
    { y: 28, segs: [[18, 36], [60, 74], [140, 42]] },
    { y: 36, segs: [[38, 52], [96, 62]] },
    { y: 44, segs: [[54, 44], [104, 42]] },
  ];
  return (
    <svg
      viewBox="0 0 200 54"
      className="mx-auto h-14 w-full max-w-[200px] text-[#4f675f] dark:text-[#84bda6]"
      aria-hidden="true"
    >
      {rows.map((row, rIdx) =>
        row.segs.map(([x, w], sIdx) => (
          <line
            key={`${rIdx}-${sIdx}`}
            x1={x}
            y1={row.y}
            x2={x + w}
            y2={row.y}
            stroke="currentColor"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeDasharray="2 3.5"
            strokeOpacity={0.34 + ((rIdx + sIdx) % 3) * 0.16}
          />
        )),
      )}
    </svg>
  );
}

/**
 * Editorial scroll experience (sections 01 through 05) for both light and dark modes.
 * Sits inside the shared sky veil + `ScrollClouds` container in `page.tsx` so the
 * pixel-art clouds and atmospheric mist flow seamlessly into `LandingFooter`.
 */
export default function LandingScroll() {
  const transition = useRouteTransition();

  return (
    <div className="landing-scroll relative z-10">
      <div className="mx-auto max-w-[980px] px-6 sm:px-10">
        {/* 01 / THE PURPOSE */}
        <section id="purpose" className="pb-20 pt-14 text-center sm:pb-28 sm:pt-20">
          <div data-reveal className="mx-auto flex max-w-md items-center justify-center gap-4">
            <span
              aria-hidden="true"
              className="h-px flex-1 bg-gradient-to-r from-transparent to-[#16231e]/18 dark:to-white/18"
            />
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#455650] dark:text-[#8da2a8] sm:text-[11px]">
              + 01 / The purpose
            </span>
            <span
              aria-hidden="true"
              className="h-px flex-1 bg-gradient-to-l from-transparent to-[#16231e]/18 dark:to-white/18"
            />
          </div>

          <h1
            data-reveal
            className="mx-auto mt-7 max-w-2xl text-[2.45rem] font-normal leading-[1.06] tracking-[-0.035em] text-[#16231e] dark:text-[#f3f2ec] sm:text-[3.5rem] md:text-[4rem]"
          >
            Better software.
            <br />
            Less wasted compute.
          </h1>

          <p
            data-reveal
            className="mx-auto mt-6 max-w-lg text-[14px] leading-[1.68] text-[#455650] dark:text-[#a1b4b9] sm:text-[15px]"
          >
            Ecoaudit uncovers avoidable resource waste in your codebase. Inspect the evidence,
            understand the cost where it can be measured, and make focused improvements.
          </p>

          <div data-reveal className="mt-9 flex justify-center">
            <PillAction href="/home">Explore the auditor</PillAction>
          </div>
        </section>

        <SectionDivider />

        {/* 02 / HOW IT WORKS */}
        <section id="how-it-works" className="py-20 sm:py-28">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div data-reveal className="lg:col-span-5">
              <div className="flex items-center gap-3.5">
                <span className="whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.22em] text-[#455650] dark:text-[#8da2a8] sm:text-[11px]">
                  + 02 / How it works
                </span>
                <span aria-hidden="true" className="h-px flex-1 bg-[#16231e]/16 dark:bg-white/14" />
              </div>

              <h2 className="mt-5 text-[2rem] font-normal leading-[1.1] tracking-[-0.03em] text-[#16231e] dark:text-[#f3f2ec] sm:text-[2.6rem]">
                From repository to meaningful findings.
              </h2>

              <p className="mt-5 text-[14px] leading-[1.7] text-[#455650] dark:text-[#a1b4b9] sm:text-[15px]">
                Paste a public GitHub URL. Ecoaudit reads source and configuration, evaluates
                supported checks, and validates the evidence before reporting. Your code is never
                executed by the repository scanner.
              </p>
            </div>

            {/* Repository scan illustrative window card */}
            <div data-reveal className="lg:col-span-7">
              <div className="landing-editorial-card overflow-hidden rounded-2xl">
                <div className="flex items-center justify-between border-b border-[#16231e]/10 px-5 py-3 dark:border-white/10">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#455650] dark:text-[#8da2a8]">
                    Ecoaudit / Repository scan
                  </span>
                  <div aria-hidden="true" className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full border border-[#16231e]/25 dark:border-white/25" />
                    <span className="h-2 w-2 rounded-full border border-[#16231e]/25 dark:border-white/25" />
                    <span className="h-2 w-2 rounded-full border border-[#16231e]/25 dark:border-white/25" />
                  </div>
                </div>

                <div className="p-5 sm:p-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5c6d67] dark:text-[#7f959c]">
                    01 — Repository
                  </p>

                  <Link
                    href="/home"
                    onNavigate={(event) => transition?.intercept(event, "/home")}
                    className="group mt-2.5 flex items-center justify-between rounded-xl border border-[#16231e]/12 bg-[#fbf9f2]/85 px-4 py-3 font-mono text-xs text-[#16231e] transition-colors hover:border-[#0f4a3c]/35 hover:bg-white/95 dark:border-white/12 dark:bg-[#081016]/80 dark:text-[#edf2f3] dark:hover:border-[#34d399]/40 dark:hover:bg-[#0d1820]/95"
                  >
                    <span className="truncate">github.com/owner/repository</span>
                    <ChevronRight
                      size={14}
                      className="shrink-0 text-[#455650] transition-transform group-hover:translate-x-0.5 group-hover:text-[#0f4a3c] dark:text-[#8da2a8] dark:group-hover:text-[#34d399]"
                    />
                  </Link>

                  {/* 4-step pipeline flow */}
                  <div className="mt-7 grid grid-cols-4 items-start gap-2">
                    {PIPELINE_STEPS.map(({ label, icon: Icon }, idx) => (
                      <div key={label} className="relative flex flex-col items-center text-center">
                        {idx < PIPELINE_STEPS.length - 1 && (
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute left-[calc(50%+20px)] right-[calc(-50%+20px)] top-[18px] border-t border-dashed border-[#16231e]/22 dark:border-white/20"
                          />
                        )}
                        <span className="relative z-10 grid h-9 w-9 place-items-center rounded-full border border-[#16231e]/16 bg-[#fbf9f2]/90 text-[#22352e] shadow-[0_2px_8px_rgba(22,35,30,0.04)] dark:border-white/15 dark:bg-[#101e25]/92 dark:text-[#d8e5e2] dark:shadow-[0_4px_12px_rgba(0,0,0,0.3)]">
                          <Icon size={15} strokeWidth={1.65} />
                        </span>
                        <span className="mt-2.5 text-[11px] font-medium text-[#2f423b] dark:text-[#c7d6d8]">
                          {label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#16231e]/10 bg-[#efeadd]/45 px-5 py-3 dark:border-white/10 dark:bg-white/[0.03]">
                  <span className="text-[11px] font-medium text-[#455650] dark:text-[#9cb0b5]">
                    Evidence-backed findings
                  </span>
                  <span className="rounded-full border border-[#0f4a3c]/18 bg-[#d7e5dc]/75 px-2.5 py-0.5 font-mono text-[9px] font-medium uppercase tracking-[0.16em] text-[#284b3e] dark:border-[#34d399]/28 dark:bg-[#10b981]/14 dark:text-[#6ee7b7]">
                    Illustrative flow
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 4-column taxonomy bar */}
          <div
            data-reveal
            className="mt-14 grid grid-cols-1 border-y border-[#16231e]/14 dark:border-white/12 sm:grid-cols-2 lg:grid-cols-4"
          >
            {TAXONOMY_CATEGORIES.map((item, idx) => (
              <div
                key={item.code}
                className={`py-6 sm:px-5 ${
                  idx > 0 ? "border-t border-[#16231e]/10 dark:border-white/10 sm:border-t-0" : ""
                } ${idx % 2 === 1 ? "sm:border-l sm:border-[#16231e]/10 sm:dark:border-white/10" : ""} ${
                  idx >= 2
                    ? "sm:border-t sm:border-[#16231e]/10 sm:dark:border-white/10 lg:border-t-0"
                    : ""
                } ${idx > 0 ? "lg:border-l lg:border-[#16231e]/10 lg:dark:border-white/10" : "lg:pl-0"} ${
                  idx === TAXONOMY_CATEGORIES.length - 1 ? "lg:pr-0" : ""
                }`}
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5d6e68] dark:text-[#7f959c]">
                  {item.code}
                </p>
                <h3 className="mt-2 text-[15px] font-medium text-[#16231e] dark:text-[#f3f2ec]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[12.5px] leading-[1.58] text-[#4d5e58] dark:text-[#98acb1]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <p
            data-reveal
            className="mt-4 font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#5b6c66] dark:text-[#7e939a] sm:text-[10px]"
          >
            251 checks in the taxonomy &middot; actual coverage depends on available evidence
          </p>
        </section>

        <SectionDivider />

        {/* 03 / THE EVIDENCE */}
        <section id="evidence" className="py-20 sm:py-28">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Finding example card */}
            <div data-reveal className="order-2 lg:order-1 lg:col-span-7">
              <div className="landing-editorial-card overflow-hidden rounded-2xl">
                <div className="flex items-center justify-between border-b border-[#16231e]/10 px-5 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#556660] dark:border-white/10 dark:text-[#869ba1]">
                  <span>Finding / Example</span>
                  <span>Static candidate</span>
                </div>

                <div className="p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-[17px] font-medium tracking-[-0.015em] text-[#16231e] dark:text-[#f3f2ec]">
                        Repeated database queries
                      </h3>
                      <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#5e6f69] dark:text-[#7e949a]">
                        src/orders.py &middot; illustrative source
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full border border-[#0f4a3c]/20 bg-[#d7e5dc]/75 px-2.5 py-0.5 font-mono text-[9.5px] font-medium uppercase tracking-[0.16em] text-[#284b3e] dark:border-[#34d399]/28 dark:bg-[#10b981]/14 dark:text-[#6ee7b7]">
                      Review
                    </span>
                  </div>

                  {/* Code snippet */}
                  <div className="mt-4 overflow-x-auto rounded-xl border border-[#16231e]/10 bg-[#ece6d5]/70 py-2.5 font-mono text-[12px] leading-6 text-[#273832] dark:border-white/10 dark:bg-[#070f14]/82 dark:text-[#c7d5d8]">
                    <div className="flex gap-4 px-3.5">
                      <span className="w-5 select-none text-right text-[#768680] dark:text-[#5c7279]">
                        14
                      </span>
                      <span>
                        <span className="text-[#4a6258] dark:text-[#6ee7b7]">for</span> order{" "}
                        <span className="text-[#4a6258] dark:text-[#6ee7b7]">in</span> orders:
                      </span>
                    </div>
                    <div className="flex gap-4 border-l-2 border-[#6e7e58] bg-[#e2d9bd]/80 px-3 text-[#16231e] dark:border-[#dcbf84] dark:bg-[#dcbf84]/12 dark:text-[#faf4e4]">
                      <span className="w-5 select-none text-right text-[#5f6e50] dark:text-[#dcbf84]">
                        15
                      </span>
                      <span className="pl-3 font-medium">
                        user = db.get_user(order.user_id)
                      </span>
                    </div>
                    <div className="flex gap-4 px-3.5">
                      <span className="w-5 select-none text-right text-[#768680] dark:text-[#5c7279]">
                        16
                      </span>
                      <span className="pl-3">results.append(user)</span>
                    </div>
                  </div>

                  {/* Recommendation */}
                  <div className="mt-4 border-t border-[#16231e]/10 pt-3.5 dark:border-white/10">
                    <p className="text-[12px] font-semibold text-[#16231e] dark:text-[#f3f2ec]">
                      Recommendation
                    </p>
                    <p className="mt-1 text-[12.5px] leading-[1.6] text-[#495a54] dark:text-[#9cb0b5]">
                      Investigate batching or prefetching related data. Runtime evidence may be
                      needed to quantify impact.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right editorial copy */}
            <div data-reveal className="order-1 lg:order-2 lg:col-span-5">
              <div className="flex items-center gap-3.5">
                <span className="whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.22em] text-[#455650] dark:text-[#8da2a8] sm:text-[11px]">
                  + 03 / The evidence
                </span>
                <span aria-hidden="true" className="h-px flex-1 bg-[#16231e]/16 dark:bg-white/14" />
              </div>

              <h2 className="mt-5 text-[2rem] font-normal leading-[1.1] tracking-[-0.03em] text-[#16231e] dark:text-[#f3f2ec] sm:text-[2.6rem]">
                Find the waste.
                <br />
                Not just a number.
              </h2>

              <p className="mt-5 text-[14px] leading-[1.7] text-[#455650] dark:text-[#a1b4b9] sm:text-[15px]">
                Every finding includes evidence, confidence, a recommendation and technical
                references. Review the cited source and copy focused context to your coding agent.
              </p>

              <div className="mt-8">
                <PillAction href="/reports">Inspect the methodology</PillAction>
              </div>
            </div>
          </div>
        </section>

        <SectionDivider />

        {/* 04 / ENVIRONMENTAL IMPACT */}
        <section id="impact" className="py-20 text-center sm:py-28">
          <div data-reveal className="mx-auto flex max-w-md items-center justify-center gap-4">
            <span
              aria-hidden="true"
              className="h-px flex-1 bg-gradient-to-r from-transparent to-[#16231e]/18 dark:to-white/18"
            />
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#455650] dark:text-[#8da2a8] sm:text-[11px]">
              + 04 / Environmental impact
            </span>
            <span
              aria-hidden="true"
              className="h-px flex-1 bg-gradient-to-l from-transparent to-[#16231e]/18 dark:to-white/18"
            />
          </div>

          <h2
            data-reveal
            className="mx-auto mt-6 max-w-2xl text-[2.2rem] font-normal leading-[1.1] tracking-[-0.03em] text-[#16231e] dark:text-[#f3f2ec] sm:text-[3rem]"
          >
            Measure what matters.
          </h2>

          <p
            data-reveal
            className="mx-auto mt-5 max-w-xl text-[14px] leading-[1.68] text-[#455650] dark:text-[#a1b4b9] sm:text-[15px]"
          >
            Explore measured workload and energy data, with carbon and water estimates clearly
            distinguished from measurements. No invented savings from static findings.
          </p>

          <div
            data-reveal
            className="mt-12 grid grid-cols-1 gap-10 border-y border-[#16231e]/12 py-10 dark:border-white/12 md:grid-cols-3 md:gap-6"
          >
            <div className="flex flex-col items-center px-3">
              <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#5a6b65] dark:text-[#8399a0]">
                Measured / Illustration
              </p>
              <div className="mt-4 w-full">
                <EnergyChartSvg />
              </div>
              <h3 className="mt-4 text-[16px] font-medium text-[#16231e] dark:text-[#f3f2ec]">
                Energy
              </h3>
              <p className="mt-1 text-[12.5px] text-[#4c5d57] dark:text-[#98acb1]">
                Measured locally where supported.
              </p>
            </div>

            <div className="flex flex-col items-center border-t border-[#16231e]/10 px-3 pt-8 dark:border-white/10 md:border-l md:border-t-0 md:pt-0">
              <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#5a6b65] dark:text-[#8399a0]">
                Modelled / Illustration
              </p>
              <div className="mt-4 w-full">
                <CarbonChartSvg />
              </div>
              <h3 className="mt-4 text-[16px] font-medium text-[#16231e] dark:text-[#f3f2ec]">
                Carbon
              </h3>
              <p className="mt-1 text-[12.5px] text-[#4c5d57] dark:text-[#98acb1]">
                Modelled from documented factors.
              </p>
            </div>

            <div className="flex flex-col items-center border-t border-[#16231e]/10 px-3 pt-8 dark:border-white/10 md:border-l md:border-t-0 md:pt-0">
              <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#5a6b65] dark:text-[#8399a0]">
                Modelled / Illustration
              </p>
              <div className="mt-4 w-full">
                <WaterChartSvg />
              </div>
              <h3 className="mt-4 text-[16px] font-medium text-[#16231e] dark:text-[#f3f2ec]">
                Water
              </h3>
              <p className="mt-1 text-[12.5px] text-[#4c5d57] dark:text-[#98acb1]">
                Modelled consumption ranges
              </p>
            </div>
          </div>

          <p
            data-reveal
            className="mt-5 font-mono text-[9.5px] uppercase tracking-[0.22em] text-[#586963] dark:text-[#7e939a] sm:text-[10px]"
          >
            CI workload &middot; modelled ranges &middot; opt-in local process monitoring
          </p>
        </section>

        <SectionDivider />

        {/* 05 / TAKE THE NEXT STEP */}
        <section id="next-step" className="pb-24 pt-16 sm:pb-36 sm:pt-24">
          <div
            data-reveal
            className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center"
          >
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#4c5d57] dark:text-[#8da2a8] sm:text-[11px]">
                + 05 / Take the next step
              </p>
              <h2 className="mt-2.5 text-[1.85rem] font-normal leading-[1.12] tracking-[-0.03em] text-[#16231e] dark:text-[#f3f2ec] sm:text-[2.4rem]">
                Make every computation count.
              </h2>
            </div>

            <PillAction href="/home">Scan a repository</PillAction>
          </div>

          <div
            data-reveal
            className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#16231e]/12 pt-5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#455650] dark:border-white/12 dark:text-[#8499a0]"
          >
            <span>Ecoaudit / Software sustainability</span>
            <a
              href="https://github.com/AWS-env/environmental-hacks"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#16231e] dark:hover:text-[#f3f2ec]"
            >
              <span>GitHub</span>
              <ArrowUpRight size={12} strokeWidth={1.8} />
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
