"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import type { TherapyMedia } from "@/types/guardian";
import {
  InlineVideoPlayer,
  MediaPreview,
  MediaThumbnail,
  mediaControl,
} from "./media-items";

export type OpenMedia = (index: number) => void;

export function MediaCarousel({
  media,
  open,
}: {
  media: TherapyMedia[];
  open: OpenMedia;
}) {
  const [index, setIndex] = useState(0);
  const region = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [viewport, api] = useEmblaCarousel({
    duration: 24,
    watchFocus: false,
    watchDrag: (_, event) =>
      !(
        event.target instanceof Element &&
        event.target.closest("[data-media-interactive]")
      ),
  });

  useEffect(() => {
    if (!api) return;
    const sync = () => {
      const next = api.selectedScrollSnap();
      const activeSlide = document.activeElement?.closest(
        "[data-therapy-slide]",
      );
      if (
        activeSlide &&
        region.current?.contains(activeSlide) &&
        activeSlide !== api.slideNodes()[next]
      ) {
        region.current.focus({ preventScroll: true });
      }
      setIndex(next);
    };
    api.on("select", sync).on("reInit", sync);
    return () => {
      api.off("select", sync).off("reInit", sync);
    };
  }, [api]);

  const first = media[0];
  const current = media[index] ?? first;
  if (!first) return null;
  const multiple = media.length > 1;
  const portrait = (first.width ?? 0) < (first.height ?? 0);
  const shape = portrait
    ? "aspect-[4/5]"
    : first.type === "video"
      ? "aspect-video"
      : first.width === first.height
        ? "aspect-square"
        : "aspect-[3/2]";

  return (
    <div
      ref={region}
      role="region"
      aria-label="Mídias do atendimento"
      aria-roledescription="carrossel"
      tabIndex={multiple ? 0 : undefined}
      className="min-w-0 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-sage"
      onKeyDown={(event) => {
        if (
          !multiple ||
          event.altKey ||
          event.ctrlKey ||
          event.metaKey ||
          (event.target instanceof Element && event.target.closest("video"))
        )
          return;
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          if (event.key === "ArrowLeft") api?.scrollPrev(!!reduced);
          else api?.scrollNext(!!reduced);
        }
      }}
    >
      <div
        className={cn(
          "relative max-h-[min(480px,70svh)] w-full overflow-hidden bg-navy-deep",
          shape,
        )}
      >
        <div ref={viewport} className="h-full overflow-hidden">
          <div className="flex h-full touch-pan-y">
            {media.map((item, position) => (
              <div
                key={item.id}
                data-therapy-slide
                aria-hidden={position !== index}
                className="relative min-w-0 flex-[0_0_100%]"
              >
                {Math.abs(position - index) <= 1 &&
                  (item.type === "video" ? (
                    position === index ? (
                      <InlineVideoPlayer
                        media={item}
                        open={() => open(position)}
                        eager
                      />
                    ) : (
                      <MediaPreview
                        media={item}
                        sizes="(min-width: 768px) 720px, 100vw"
                        className="object-contain"
                      />
                    )
                  ) : (
                    <button
                      type="button"
                      onClick={() => open(position)}
                      tabIndex={position === index ? 0 : -1}
                      className="group relative block size-full cursor-zoom-in focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-sage"
                      aria-label={`Ampliar fotografia: ${item.title}`}
                    >
                      <Image
                        src={item.src}
                        alt={item.alt}
                        fill
                        sizes="(min-width: 768px) 720px, 100vw"
                        loading={position === index ? "eager" : "lazy"}
                        className="pointer-events-none object-contain"
                        draggable={false}
                      />
                      {position === index && (
                        <span
                          aria-hidden
                          className={cn(
                            mediaControl,
                            "absolute right-3 bottom-3",
                          )}
                        >
                          <Expand className="size-4" />
                        </span>
                      )}
                    </button>
                  ))}
              </div>
            ))}
          </div>
        </div>
        <span
          aria-hidden
          className="pointer-events-none absolute top-3 right-3 rounded-full bg-navy-deep/85 px-3 py-1.5 text-xs font-bold text-white tabular-nums"
          data-feed-counter
        >
          {index + 1}/{media.length}
        </span>
        {multiple && (
          <>
            <button
              type="button"
              aria-label="Mídia anterior"
              disabled={index === 0}
              onClick={() => api?.scrollPrev(!!reduced)}
              className={cn(
                mediaControl,
                "absolute top-1/2 left-2 -translate-y-1/2 disabled:invisible sm:left-4",
              )}
            >
              <ChevronLeft aria-hidden className="size-5" />
            </button>
            <button
              type="button"
              aria-label="Próxima mídia"
              disabled={index === media.length - 1}
              onClick={() => api?.scrollNext(!!reduced)}
              className={cn(
                mediaControl,
                "absolute top-1/2 right-2 -translate-y-1/2 disabled:invisible sm:right-4",
              )}
            >
              <ChevronRight aria-hidden className="size-5" />
            </button>
          </>
        )}
      </div>
      <div className="flex min-h-10 flex-wrap items-center justify-between gap-x-3 px-4 pt-2 text-xs text-muted-foreground sm:px-5">
        <p aria-live="polite">
          <span className="sr-only">{`Mídia ${index + 1} de ${media.length}. `}</span>
          {current.title}
        </p>
        {multiple &&
          (media.length <= 8 ? (
            <div className="flex items-center" aria-label="Selecionar mídia">
              {media.map((item, position) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`Ir para mídia ${position + 1}`}
                  aria-current={position === index ? "true" : undefined}
                  onClick={() => api?.scrollTo(position, !!reduced)}
                  className="grid size-6 place-items-center rounded-full"
                >
                  <span
                    className={cn(
                      "h-1.5 rounded-full transition-all motion-reduce:transition-none",
                      position === index ? "w-3 bg-sage-deep" : "w-1.5 bg-sand",
                    )}
                  />
                </button>
              ))}
            </div>
          ) : (
            <div
              aria-hidden
              className="h-1 w-20 overflow-hidden rounded-full bg-sand"
            >
              <div
                className="h-full rounded-full bg-sage-deep motion-safe:transition-[width] motion-safe:duration-200"
                style={{ width: `${((index + 1) / media.length) * 100}%` }}
              />
            </div>
          ))}
      </div>
    </div>
  );
}

export function MediaMosaic({
  media,
  open,
}: {
  media: TherapyMedia[];
  open: OpenMedia;
}) {
  const count = media.length;
  return (
    <div
      className={cn(
        "grid w-full auto-rows-fr gap-1 overflow-hidden bg-sand",
        count === 1 ? "aspect-[3/2]" : "grid-cols-2",
        count > 2 && "aspect-[1.4] max-h-105",
      )}
    >
      {media.slice(0, 4).map((item, index) => (
        <MediaThumbnail
          key={item.id}
          media={item}
          open={() => open(index)}
          extra={index === 3 ? count - 4 : 0}
          className={cn(
            count === 2 && "aspect-square",
            count === 3 && index === 0 && "row-span-2",
          )}
        />
      ))}
    </div>
  );
}
