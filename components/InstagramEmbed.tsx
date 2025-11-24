"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    instgrm?: {
      Embeds: {
        process: () => void;
      };
    };
  }
}

type InstagramEmbedProps = {
  url: string;
  caption?: string;
  compact?: boolean;
};

export function InstagramEmbed({
  url,
  caption,
  compact = false,
}: InstagramEmbedProps) {
  useEffect(() => {
    const embedSrc = "https://www.instagram.com/embed.js";
    const invokeEmbed = () => window.instgrm?.Embeds?.process();

    if (!document.querySelector(`script[src="${embedSrc}"]`)) {
      const script = document.createElement("script");
      script.src = embedSrc;
      script.async = true;
      script.defer = true;
      script.onload = invokeEmbed;
      document.body.appendChild(script);
    } else {
      invokeEmbed();
    }

    const timeoutId = window.setTimeout(invokeEmbed, 250);
    return () => window.clearTimeout(timeoutId);
  }, [url]);

  return (
    <div className="relative w-full overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-[0_20px_60px_-32px_rgba(0,0,0,0.45)] transition-shadow hover:shadow-[0_28px_80px_-42px_rgba(0,0,0,0.5)] dark:border-zinc-800 dark:bg-zinc-950">
      <blockquote
        className="instagram-media m-0 w-full"
        data-instgrm-captioned={!compact}
        data-instgrm-permalink={url}
        data-instgrm-version="14"
        data-instgrm-hide-caption={compact}
      >
        <a href={url} target="_blank" rel="noopener noreferrer">
          View this post on Instagram
        </a>
      </blockquote>
      {caption ? (
        <div className="border-t border-zinc-200 px-6 py-5 text-sm text-zinc-600 dark:border-zinc-800 dark:text-zinc-400">
          {caption}
        </div>
      ) : null}
    </div>
  );
}
