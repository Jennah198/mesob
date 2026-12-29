"use client";

import { ExternalLink, Play } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

type Props = { id: string; title: string; channel: string; seconds: number; amharic: boolean; note: string; featured: boolean };

const length = (s: number) => {
  const m = Math.max(1, Math.round(s / 60));
  return m >= 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : `${m} min`;
};

/**
 * Shows a thumbnail first and loads YouTube's player only on click, which
 * saves a lot of data on a phone connection. Uses the no-cookie domain.
 */
export function VideoPlayer({ id, title, channel, seconds, amharic, note, featured }: Props) {
  const [playing, setPlaying] = useState(false);
  const [fallbackJpg, setFallbackJpg] = useState(false);
  const wide = featured || playing;
  const thumb = featured ? "hqdefault" : "mqdefault";
  const thumbSrc = fallbackJpg
    ? `https://i.ytimg.com/vi/${id}/${thumb}.jpg`
    : `https://i.ytimg.com/vi_webp/${id}/${thumb}.webp`;
  return (
    <li className={`grid gap-x-6 gap-y-4 ${wide ? "" : "sm:grid-cols-[15rem_1fr] sm:items-start"}`}>
      <div className="bg-raised relative aspect-video overflow-hidden rounded-xl">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            className="size-full"
          />
        ) : (
          <button type="button" onClick={() => setPlaying(true)} className="group block size-full" aria-label={`Play ${title}`}>
            <Image
              src={thumbSrc}
              alt=""
              width={featured ? 480 : 320}
              height={featured ? 360 : 180}
              loading="lazy"
              decoding="async"
              fetchPriority="low"
              onError={() => {
                if (!fallbackJpg) setFallbackJpg(true);
              }}
              className="size-full object-cover"
            />
            <span className={`absolute grid place-items-center rounded-full bg-white text-[#191d17] shadow-[var(--shadow)] transition-transform group-active:scale-95 ${featured ? "bottom-4 left-4 size-14" : "bottom-3 left-3 size-10"}`}>
              <Play className={`translate-x-px fill-current ${featured ? "size-5" : "size-4"}`} aria-hidden />
            </span>
          </button>
        )}
      </div>
      <div>
        <h3 className={`leading-snug ${wide ? "text-xl" : "text-[1.0625rem]"}`}>{title}</h3>
        <p className="text-soft mt-1.5 text-base">{note}</p>
        <p className="text-muted mt-1.5 flex flex-wrap items-center gap-x-3 text-[0.9375rem]">
          <span>{channel}</span>
          <span className="tabular-nums">{length(seconds)}</span>
          {amharic && <span>In Amharic</span>}
          <a href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noreferrer" className="link inline-flex min-h-8 items-center gap-1">
            YouTube <ExternalLink className="size-3.5" aria-hidden />
          </a>
        </p>
      </div>
    </li>
  );
}
