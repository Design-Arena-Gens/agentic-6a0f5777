type Highlight = {
  id: string;
  title: string;
  metric: string;
  description: string;
  action: string;
};

type StrategyHighlightsProps = {
  highlights: Highlight[];
};

export function StrategyHighlights({ highlights }: StrategyHighlightsProps) {
  return (
    <section className="w-full rounded-[2.5rem] border border-zinc-200/60 bg-gradient-to-br from-white via-white to-emerald-50 p-8 shadow-[0_35px_120px_-60px_rgba(16,185,129,0.45)] dark:border-white/5 dark:from-white/5 dark:via-white/5 dark:to-emerald-500/10 lg:p-12">
      <header className="flex flex-col gap-2 pb-8">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-500">
          What&apos;s working
        </span>
        <h2 className="text-3xl font-semibold text-zinc-900 dark:text-white md:text-4xl">
          Strategic takeaways ready for your next drop
        </h2>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 md:text-base">
          Translate the reel&apos;s energy into campaigns, ads, and landing
          pages. These are the narrative pivots worth remixing instantly.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        {highlights.map((item) => (
          <article
            key={item.id}
            className="flex flex-col gap-4 rounded-3xl border border-zinc-200 bg-white/80 p-6 backdrop-blur-sm transition-transform hover:-translate-y-1 hover:shadow-[0_35px_120px_-70px_rgba(15,118,110,0.65)] dark:border-white/10 dark:bg-white/10"
          >
            <div className="flex items-baseline justify-between">
              <h3 className="text-xl font-semibold text-zinc-900 dark:text-white">
                {item.title}
              </h3>
              <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-600 dark:text-emerald-300">
                {item.metric}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              {item.description}
            </p>
            <div className="rounded-2xl border border-emerald-200/60 bg-emerald-500/5 p-4 text-sm text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-200">
              <p className="font-semibold uppercase tracking-[0.2em] text-xs text-emerald-500 dark:text-emerald-200">
                Next move
              </p>
              <p className="mt-1 leading-relaxed">{item.action}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
