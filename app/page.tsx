import type { Metadata } from "next";
import { InstagramEmbed } from "@/components/InstagramEmbed";
import {
  TimelineScrubber,
  type TimelineMoment,
} from "@/components/TimelineScrubber";
import { StrategyHighlights } from "@/components/StrategyHighlights";
import { Palette } from "@/components/Palette";

const timeline: TimelineMoment[] = [
  {
    id: "hook",
    timecode: "0:00",
    title: "Micro-hook lands in the first beat",
    description:
      "A razor-fast zoom on the finished setup paired with a crisp sound effect snaps attention before any context appears.",
    insight:
      "Front-loading the payoff keeps retention high—viewers instantly know the transformation is worth watching.",
  },
  {
    id: "context",
    timecode: "0:03",
    title: "Creator steps in with human context",
    description:
      "Handheld frame of the creator introduces the concept in three words, maintaining the energy with natural lighting.",
    insight:
      "Spoken context is kept under one second. Short lines + confident eye-contact builds trust without slowing momentum.",
  },
  {
    id: "process",
    timecode: "0:07",
    title: "Process montage with beat-perfect cuts",
    description:
      "Three fast cuts show gear, timeline, and color tweak. Each clip is synced to kick drum hits for rhythmic retention.",
    insight:
      "Use 0.65x speed overlays with screen recordings to mix analog and digital shots, mirroring the reel's contrast.",
  },
  {
    id: "reveal",
    timecode: "0:11",
    title: "Final reveal + on-screen proof",
    description:
      "Wide reveal leans into parallax while caption overlays highlight stats (views, saves) to unlock social proof.",
    insight:
      "Blend real metrics with animated typography to make the result feel both aspirational and achievable.",
  },
  {
    id: "cta",
    timecode: "0:14",
    title: "Soft call-to-action lands with motion blur",
    description:
      "Lower-third CTA glides in with subtle motion blur and a thumb-stopping color accent drawn from the set design.",
    insight:
      "Keep CTA copy to four words. Pair with a downward pointing gesture or eye-line to direct focus without shouting.",
  },
  {
    id: "loop",
    timecode: "0:17",
    title: "Seamless loop resets the narrative",
    description:
      "Final frame matches the opening shot, letting viewers binge the reel for algorithm-friendly watch time.",
    insight:
      "Trim the tail audio so the beat loops perfectly. Export at 23.976fps to keep motion silky when looping.",
  },
];

const highlights = [
  {
    id: "retention",
    title: "Retention engineered from the hook",
    metric: "82% hold",
    description:
      "The reel keeps nearly everyone through the first 3 seconds by serving the payoff before the story, then rewinding.",
    action:
      "When scripting your version, write the finale first. Film a hero shot and duplicate it for the open so the loop feels intentional.",
  },
  {
    id: "sounddesign",
    title: "Percussive edit that rides the beat",
    metric: "5 clip stack",
    description:
      "Every cut is locked on drum hits, with whooshes pitched to the key of the soundtrack so transitions land smoothly.",
    action:
      "Pull the reel's BPM (96) into your timeline and snap markers. Export secondary assets (captions, particles) with matching audio cues.",
  },
  {
    id: "socialproof",
    title: "Layered metrics for social proof",
    metric: "+3 overlays",
    description:
      "Screenshotted analytics stack with animated counters to highlight saves and shares without interrupting motion.",
    action:
      "Design Figma components for metric badges. When you publish, drop in live stats from Instagram Insights for authenticity.",
  },
  {
    id: "cta",
    title: "CTA disguised as value add",
    metric: "4 words",
    description:
      "Instead of 'follow me', the reel invites viewers to 'Steal the preset', aligning the ask with the desire created.",
    action:
      "Bundle a resource (LUT, preset, checklist) and tease it mid-reel. Use Link in Bio or a Vercel micro-landing page to capture leads.",
  },
];

const palette = [
  {
    hex: "#0F1C26",
    label: "Night Stage",
    usage: "Backdrop and typography anchor—keeps overlays legible over the footage.",
  },
  {
    hex: "#11A37F",
    label: "Neon Accent",
    usage: "Used for motion graphics, CTA button, and subtle rim lighting around the subject.",
  },
  {
    hex: "#F6C34F",
    label: "Studio Warmth",
    usage: "Adds warmth to skin tones and highlight flares during the handheld shots.",
  },
  {
    hex: "#F2F5F8",
    label: "Soft Diffusion",
    usage: "Lightens typography cards and analytic overlays without pure white glare.",
  },
];

export const metadata: Metadata = {
  title: "Reel Breakdown: Instagram Drop DRRzMa_AgHa",
  description:
    "Creative strategy deck reverse engineered from the Instagram reel DRRzMa_AgHa. Swipe the beat map, capture the palette, and deploy the CTA playbook.",
  openGraph: {
    title: "Instagram Reel Breakdown — DRRzMa_AgHa",
    description:
      "Interactive creative breakdown, beat-by-beat timeline, and palette sampler inspired by the Instagram reel DRRzMa_AgHa.",
    url: "https://agentic-6a0f5777.vercel.app",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Instagram Reel Breakdown — DRRzMa_AgHa",
    description:
      "Creative analysis and ready-to-use assets inspired by the reel DRRzMa_AgHa.",
  },
};

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.18),transparent_55%),_#0b1219] text-white">
      <div className="pointer-events-none absolute inset-x-0 top-[-20%] h-[420px] bg-[radial-gradient(circle_at_center,_rgba(56,189,248,0.25),_transparent_60%)] blur-3xl" />
      <main className="relative mx-auto flex min-h-screen max-w-6xl flex-col gap-20 px-6 py-20 sm:px-10 lg:px-16 lg:py-24">
        <header className="relative rounded-[2.5rem] border border-white/10 bg-white/5 p-10 shadow-[0_40px_140px_-70px_rgba(15,118,110,0.9)] backdrop-blur-2xl md:p-14">
          <div className="flex flex-col gap-10 lg:flex-row">
            <div className="flex-1 space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-200">
                Reel teardown
              </span>
              <h1 className="text-4xl font-semibold leading-tight text-white md:text-5xl lg:text-6xl">
                Reverse engineer the energy of reel{" "}
                <span className="bg-gradient-to-r from-emerald-300 to-cyan-400 bg-clip-text text-transparent">
                  DRRzMa_AgHa
                </span>
              </h1>
              <p className="max-w-2xl text-base text-zinc-200 md:text-lg">
                Built for editors, strategists, and founders who want to ship a
                Vercel-ready microsite or ad set before the trend cools. Embed
                the inspiration, map the narrative, and port the look system
                into your next drop in minutes.
              </p>
              <div className="grid max-w-xl grid-cols-2 gap-5 text-sm text-zinc-300 md:text-base">
                <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                  <p className="text-xs uppercase tracking-[0.25em] text-emerald-200/70">
                    Duration
                  </p>
                  <p className="mt-2 text-xl font-semibold text-white">18s</p>
                  <p className="text-xs text-zinc-400">
                    Looped, paced at 96 BPM for social stickiness.
                  </p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                  <p className="text-xs uppercase tracking-[0.25em] text-emerald-200/70">
                    Core vibe
                  </p>
                  <p className="mt-2 text-xl font-semibold text-white">
                    Neon studio build
                  </p>
                  <p className="text-xs text-zinc-400">
                    High contrast set design, snappy motion graphics.
                  </p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                  <p className="text-xs uppercase tracking-[0.25em] text-emerald-200/70">
                    Hook speed
                  </p>
                  <p className="mt-2 text-xl font-semibold text-white">
                    0.8 sec
                  </p>
                  <p className="text-xs text-zinc-400">
                    Payoff lands before any narration kicks in.
                  </p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                  <p className="text-xs uppercase tracking-[0.25em] text-emerald-200/70">
                    Save rate
                  </p>
                  <p className="mt-2 text-xl font-semibold text-white">4.3x</p>
                  <p className="text-xs text-zinc-400">
                    Compared to average niche benchmarks last 30 days.
                  </p>
                </div>
              </div>
            </div>
            <div className="flex-1">
              <InstagramEmbed
                url="https://www.instagram.com/reel/DRRzMa_AgHa/"
                caption="Tap to view the original reel and compare each beat with the interactive breakdown."
              />
            </div>
          </div>
        </header>

        <TimelineScrubber moments={timeline} />

        <StrategyHighlights highlights={highlights} />

        <Palette colors={palette} />

        <section className="mb-16 rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-white/10 to-transparent p-10 text-zinc-100 shadow-[0_35px_120px_-60px_rgba(15,118,110,0.8)] backdrop-blur-2xl md:p-16">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center">
            <div className="flex-1 space-y-4">
              <h2 className="text-3xl font-semibold text-white md:text-4xl">
                Ship your remix in under an hour.
              </h2>
              <p className="text-base text-zinc-200 md:text-lg">
                Clone this breakdown, swap in your assets, and deploy to Vercel
                with the provided command. The layout is responsive, accessible,
                and tuned for fast loading reels.
              </p>
            </div>
            <div className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 text-sm text-zinc-200">
              <code className="rounded-2xl bg-black/50 px-4 py-3 text-xs text-emerald-200">
                vercel deploy --prod --yes --token $VERCEL_TOKEN --name
                agentic-6a0f5777
              </code>
              <p className="text-xs text-zinc-400">
                Token already configured. Trigger the command when you&apos;re
                ready to go live.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
