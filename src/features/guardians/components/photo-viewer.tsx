"use client";

import { useEffect, useState, type RefObject } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useReducedMotion } from "motion/react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import type { TherapyPhoto } from "@/types/guardian";
import { longDate, type PublishedMedia } from "../lib/guardian-content";

const control =
  "grid size-11 shrink-0 place-items-center rounded-full border border-white/25 text-white transition-colors hover:bg-white/15 aria-disabled:opacity-45 focus-visible:outline-sage";

function PhotoCarousel({
  photos,
  startIndex,
}: {
  photos: PublishedMedia<TherapyPhoto>[];
  startIndex: number;
}) {
  const reduced = useReducedMotion();
  const [viewport, carousel] = useEmblaCarousel({
    startIndex,
    duration: reduced ? 0 : 22,
  });
  const [index, setIndex] = useState(startIndex);
  const photo = photos[index];

  useEffect(() => {
    if (!carousel) return;
    const update = () => setIndex(carousel.selectedScrollSnap());
    carousel.on("select", update).on("reInit", update);
    return () => {
      carousel.off("select", update).off("reInit", update);
    };
  }, [carousel]);

  return (
    <div
      className="mx-auto flex h-full w-full max-w-6xl min-h-0 flex-col gap-3 sm:gap-4"
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          carousel?.scrollPrev(!!reduced);
        }
        if (event.key === "ArrowRight") {
          event.preventDefault();
          carousel?.scrollNext(!!reduced);
        }
      }}
    >
      <div className="flex items-center justify-between gap-3">
        <div>
          <DialogTitle className="font-heading text-xl text-white sm:text-2xl">
            Fotografias da sessão
          </DialogTitle>
          <DialogDescription className="mt-1 text-white/75">
            Imagens demonstrativas
          </DialogDescription>
        </div>
        <DialogClose className={control} aria-label="Fechar visualizador">
          <X aria-hidden className="size-5" />
        </DialogClose>
      </div>
      <div
        ref={viewport}
        className="min-h-0 flex-1 overflow-hidden rounded-xl bg-black/20"
        role="region"
        aria-label="Sequência de fotografias"
        aria-roledescription="carrossel"
      >
        <div className="flex h-full touch-pan-y">
          {photos.map((item, slide) => (
            <div
              key={item.id}
              aria-hidden={slide !== index}
              className="relative min-w-0 flex-[0_0_100%]"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(min-width: 1024px) 850px, 100vw"
                className="object-contain"
              />
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-3">
        <div aria-live="polite" className="min-w-0 flex-1 basis-52">
          <p className="font-heading text-xl text-white">{photo.title}</p>
          <p className="mt-1 text-xs leading-relaxed text-white/80">
            <time dateTime={photo.session.date}>
              {longDate(photo.session.date)}
            </time>{" "}
            · {photo.session.title}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-white/80 sm:text-sm">
            {photo.description}
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            className={control}
            aria-label="Fotografia anterior"
            aria-disabled={index === 0}
            onClick={() => carousel?.scrollPrev(!!reduced)}
          >
            <ChevronLeft aria-hidden className="size-5" />
          </button>
          <span
            className="min-w-10 text-center text-xs tabular-nums text-white/90"
            aria-live="polite"
          >
            {index + 1} de {photos.length}
          </span>
          <button
            type="button"
            className={control}
            aria-label="Próxima fotografia"
            aria-disabled={index === photos.length - 1}
            onClick={() => carousel?.scrollNext(!!reduced)}
          >
            <ChevronRight aria-hidden className="size-5" />
          </button>
        </div>
      </div>
    </div>
  );
}

export function PhotoViewer({
  open,
  onOpenChange,
  photos,
  startIndex,
  triggerRef,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  photos: PublishedMedia<TherapyPhoto>[];
  startIndex: number;
  triggerRef: RefObject<HTMLButtonElement | null>;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        finalFocus={triggerRef}
        className="inset-0 flex h-dvh w-full max-w-none translate-none flex-col rounded-none border-0 bg-navy-deep px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))] text-white sm:max-w-none sm:px-8 sm:pt-[max(1.5rem,env(safe-area-inset-top))] sm:pb-[max(1.5rem,env(safe-area-inset-bottom))] data-closed:zoom-out-100 data-open:zoom-in-100"
      >
        <PhotoCarousel
          key={startIndex}
          photos={photos}
          startIndex={startIndex}
        />
      </DialogContent>
    </Dialog>
  );
}
