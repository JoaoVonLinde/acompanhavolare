"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Film, Maximize, Play } from "lucide-react";
import { cn } from "@/lib/utils";
import type { TherapyMedia, TherapyVideo } from "@/types/guardian";

export const mediaControl =
  "grid size-11 shrink-0 place-items-center rounded-full bg-navy-deep/80 text-white transition-colors hover:bg-navy-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage";

let playingVideo: HTMLVideoElement | null = null;

export function pauseTherapyVideo() {
  playingVideo?.pause();
  playingVideo = null;
}

function durationLabel(seconds: number) {
  const total = Math.floor(seconds);
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
}

export function MediaPreview({
  media,
  className,
  sizes,
  eager,
}: {
  media: TherapyMedia;
  className?: string;
  sizes: string;
  eager?: boolean;
}) {
  return (
    <Image
      src={media.type === "photo" ? media.src : media.poster}
      alt=""
      fill
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
      className={cn("object-cover", className)}
    />
  );
}

export function MediaThumbnail({
  media,
  open,
  extra = 0,
  className,
}: {
  media: TherapyMedia;
  open: () => void;
  extra?: number;
  className?: string;
}) {
  const label = extra
    ? `Abrir ${media.title} e acessar mais ${extra} mídias`
    : `Abrir ${media.type === "photo" ? "fotografia" : "vídeo"}: ${media.title}`;
  return (
    <button
      type="button"
      onClick={open}
      aria-label={label}
      className={cn(
        "group relative min-w-0 cursor-pointer overflow-hidden bg-sand focus-visible:z-10 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-sage",
        className,
      )}
    >
      <MediaPreview
        media={media}
        sizes="(min-width: 640px) 350px, 50vw"
        className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.03]"
      />
      {media.type === "video" && !extra && (
        <span className="absolute right-2 bottom-2 flex items-center gap-1.5 rounded-full bg-navy-deep/85 px-2.5 py-1.5 text-[0.7rem] font-semibold text-white">
          {media.src ? (
            <Play aria-hidden className="size-3 fill-current" />
          ) : (
            <Film aria-hidden className="size-3" />
          )}
          <span>
            {media.durationSeconds != null
              ? durationLabel(media.durationSeconds)
              : "Indisponível"}
          </span>
        </span>
      )}
      {extra > 0 && (
        <span
          aria-hidden
          className="absolute inset-0 grid place-items-center bg-navy-deep/70 font-heading text-3xl text-white"
        >
          +{extra}
        </span>
      )}
    </button>
  );
}

export function InlineVideoPlayer({
  media,
  open,
  eager,
}: {
  media: TherapyVideo;
  open?: () => void;
  eager?: boolean;
}) {
  const [requested, setRequested] = useState(false);
  const [failed, setFailed] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const attachVideo = useCallback((video: HTMLVideoElement | null) => {
    videoRef.current = video;
    // The element is mounted by the user's play action.
    if (video) {
      video.focus({ preventScroll: true });
      void video.play().catch(() => {});
    }
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    const stage = stageRef.current;
    if (!video || !stage) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || entry.intersectionRatio < 0.35)
          video.pause();
      },
      { threshold: 0.35 },
    );
    observer.observe(stage);
    const pauseWhenHidden = () => {
      if (document.hidden) video.pause();
    };
    document.addEventListener("visibilitychange", pauseWhenHidden);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", pauseWhenHidden);
      video.pause();
      if (playingVideo === video) playingVideo = null;
    };
  }, [requested, failed]);

  const available = !!media.src && !failed;

  return (
    <div
      ref={stageRef}
      className="relative h-full w-full overflow-hidden bg-navy-deep"
    >
      {requested && available ? (
        <video
          ref={attachVideo}
          src={media.src}
          poster={media.poster}
          controls
          playsInline
          preload="none"
          aria-label={media.title}
          onKeyDown={(event) => {
            if (event.key.startsWith("Arrow")) event.stopPropagation();
          }}
          onPointerDown={(event) => event.stopPropagation()}
          onPlay={(event) => {
            const current = event.currentTarget;
            if (playingVideo !== current) {
              pauseTherapyVideo();
              playingVideo = current;
            }
          }}
          onError={() => setFailed(true)}
          className="h-full w-full object-contain"
          data-media-interactive
        />
      ) : (
        <>
          <MediaPreview
            media={media}
            sizes="(min-width: 768px) 720px, 100vw"
            className="object-contain"
            eager={eager}
          />
          <div className="pointer-events-none absolute inset-0 bg-black/15" />
          {available ? (
            <button
              type="button"
              onClick={() => {
                pauseTherapyVideo();
                setRequested(true);
              }}
              className={cn(
                mediaControl,
                "absolute top-1/2 left-1/2 size-15 -translate-1/2 border border-white/50 shadow-lg",
              )}
              aria-label={`Reproduzir ${media.title}`}
              data-media-interactive
            >
              <Play aria-hidden className="ml-0.5 size-6 fill-current" />
            </button>
          ) : (
            <span className="absolute top-1/2 left-1/2 flex w-max max-w-[90%] -translate-1/2 items-center gap-2 rounded-full bg-navy-deep/90 px-4 py-3 text-center text-xs font-bold text-white">
              <Film aria-hidden className="size-4 shrink-0" /> Vídeo
              demonstrativo indisponível
            </span>
          )}
          {available && media.durationSeconds != null && (
            <span className="absolute bottom-3 left-3 rounded-full bg-navy-deep/85 px-2.5 py-1 text-xs font-bold text-white tabular-nums">
              {durationLabel(media.durationSeconds)}
            </span>
          )}
        </>
      )}
      {open && !requested && (
        <button
          type="button"
          onClick={open}
          aria-label="Ampliar vídeo"
          className={cn(mediaControl, "absolute right-3 bottom-3")}
          data-media-interactive
        >
          <Maximize aria-hidden className="size-4" />
        </button>
      )}
    </div>
  );
}
