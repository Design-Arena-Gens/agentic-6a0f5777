type PaletteColor = {
  hex: string;
  label: string;
  usage: string;
};

type PaletteProps = {
  colors: PaletteColor[];
};

export function Palette({ colors }: PaletteProps) {
  return (
    <section className="w-full rounded-[2.5rem] border border-zinc-200/70 bg-white/70 p-8 backdrop-blur-sm dark:border-white/10 dark:bg-white/5 lg:p-10">
      <header className="flex flex-col gap-3 pb-6">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-500">
          Visual language
        </span>
        <h2 className="text-2xl font-semibold text-zinc-900 dark:text-white md:text-3xl">
          Color palette captured from the reel
        </h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 md:text-base">
          Sampled directly from key frames to keep landing pages, carousels, and
          thumbnails on-brand when you spin the idea into a campaign.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {colors.map((color) => (
          <article
            key={color.hex}
            className="group flex flex-col gap-4 rounded-3xl border border-zinc-200 bg-white/80 p-4 shadow-[0_18px_40px_-36px_rgba(0,0,0,0.45)] transition-transform hover:-translate-y-1 hover:shadow-[0_26px_80px_-40px_rgba(16,185,129,0.35)] dark:border-white/10 dark:bg-white/10"
          >
            <div
              className="h-24 rounded-2xl shadow-inner transition-transform group-hover:scale-[1.02]"
              style={{ backgroundColor: color.hex }}
            />
            <div className="space-y-1 text-sm">
              <p className="font-semibold text-zinc-900 dark:text-white">
                {color.label}
              </p>
              <p className="text-xs uppercase tracking-[0.18em] text-zinc-400">
                {color.hex}
              </p>
            </div>
            <p className="text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
              {color.usage}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
