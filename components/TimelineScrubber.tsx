"use client";

import { useMemo, useState } from "react";
import { cn } from "@/lib/cn";

export type TimelineMoment = {
  id: string;
  timecode: string;
  title: string;
  description: string;
  insight: string;
};

type TimelineScrubberProps = {
  moments: TimelineMoment[];
};

export function TimelineScrubber({ moments }: TimelineScrubberProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeMoment = useMemo(
    () => moments[Math.min(activeIndex, moments.length - 1)],
    [moments, activeIndex],
  );

  return (
    <section className="w-full rounded-[2.5rem] border border-zinc-200/80 bg-white/80 p-8 backdrop-blur-lg dark:border-white/10 dark:bg-white/5 lg:p-10">
      <header className="flex flex-col gap-2 pb-6">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-500">
          Creative beat map
        </span>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-white md:text-3xl">
          Swipe through the reel&apos;s key story beats
        </h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 md:text-base">
          Each moment maps to a visual punchline. Drag the scrubber to uncover
          pacing, hook placement, and messaging shifts.
        </p>
      </header>

      <div className="flex flex-col gap-8 md:flex-row md:items-start md:gap-10">
        <div className="flex-1">
          <div className="relative flex items-center gap-4">
            <span className="w-16 text-xs font-medium uppercase tracking-[0.18em] text-zinc-500">
              Start
            </span>
            <input
              type="range"
              min={0}
              max={moments.length - 1}
              value={activeIndex}
              className="h-1 flex-1 appearance-none rounded-full bg-zinc-200 accent-emerald-500 dark:bg-zinc-700"
              onChange={(event) => setActiveIndex(Number(event.target.value))}
            />
            <span className="w-16 text-right text-xs font-medium uppercase tracking-[0.18em] text-zinc-500">
              End
            </span>
          </div>
          <div className="mt-3 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">
            <span>{moments[0].timecode}</span>
            <span>{moments[moments.length - 1].timecode}</span>
          </div>
        </div>

        <article className="flex flex-1 flex-col gap-4 rounded-3xl border border-zinc-200 bg-gradient-to-br from-white via-white to-zinc-50 p-6 shadow-[0_20px_60px_-40px_rgba(15,118,110,0.45)] dark:border-white/10 dark:from-zinc-900 dark:via-zinc-900 dark:to-zinc-950">
          <div className="flex items-center justify-between gap-4">
            <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-200">
              {activeMoment.timecode}
            </span>
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-400">
              Beat {activeIndex + 1}/{moments.length}
            </span>
          </div>

          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-zinc-900 dark:text-white md:text-2xl">
              {activeMoment.title}
            </h3>
            <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 md:text-base">
              {activeMoment.description}
            </p>
          </div>

          <div className="rounded-2xl border border-emerald-200/70 bg-emerald-500/5 p-4 text-sm text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-500/10 dark:text-emerald-100">
            <p className="font-semibold uppercase tracking-[0.2em] text-xs text-emerald-600/80 dark:text-emerald-200/80">
              Creator insight
            </p>
            <p className="mt-1 leading-relaxed">{activeMoment.insight}</p>
          </div>
        </article>
      </div>

      <ul className="mt-8 grid gap-4 md:grid-cols-2">
        {moments.map((moment, index) => (
          <li
            key={moment.id}
            className={cn(
              "rounded-3xl border border-transparent bg-zinc-100/60 p-4 text-sm text-zinc-600 transition-all dark:bg-white/5 dark:text-zinc-300",
              index === activeIndex
                ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 shadow-[0_20px_60px_-45px_rgba(16,185,129,0.9)] dark:text-emerald-100"
                : "hover:border-zinc-300/70 hover:bg-white/80 dark:hover:border-white/10 dark:hover:bg-white/10",
            )}
          >
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.18em]">
              <span>{moment.timecode}</span>
              <span>
                Beat {index + 1}/{moments.length}
              </span>
            </div>
            <p className="mt-2 font-medium text-zinc-900 dark:text-white">
              {moment.title}
            </p>
            <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
              {moment.description}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
