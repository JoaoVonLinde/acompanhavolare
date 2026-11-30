"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Film, Images, Maximize2, Play } from "lucide-react";
import { Dialog, DialogTrigger } from "@/components/ui/dialog";
import { displayDate } from "@/features/patients/lib/patient-utils";
import type { TherapyPhoto, TherapyVideo } from "@/types/guardian";
import type { PublishedMedia } from "../lib/guardian-content";
import { EmptyNotice } from "./guardian-ui";
import { PhotoViewer } from "./photo-viewer";
import { VideoPlayer } from "./video-player";

const tileClass =
  "group block w-full cursor-pointer rounded-xl text-left transition-transform duration-(--time-click) active:scale-[0.985] motion-reduce:transform-none";

function MediaCaption({
  media,
}: {
  media: PublishedMedia<TherapyPhoto | TherapyVideo>;
}) {
  return (
    <span className="block px-0.5 pt-2.5">
      <span className="block text-sm leading-snug font-bold text-navy sm:text-base">
        {media.title}
      </span>
      <span className="mt-1 block text-[11px] leading-relaxed text-muted-foreground sm:text-xs">
        <time dateTime={media.session.date}>
          {displayDate(media.session.date)}
        </time>{" "}
        · {media.session.title}
      </span>
    </span>
  );
}

export function PhotoGallery({
  photos,
}: {
  photos: PublishedMedia<TherapyPhoto>[];
}) {
  const [startIndex, setStartIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  if (!photos.length) {
    return (
      <EmptyNotice
        icon={Images}
        title="Nenhuma fotografia disponível por enquanto."
        description="As fotografias autorizadas pela clínica aparecerão aqui quando forem compartilhadas."
      />
    );
  }

  return (
    <>
      <ul className="grid grid-cols-2 gap-x-3 gap-y-5 sm:gap-x-5 lg:grid-cols-4">
        {photos.map((photo, index) => (
          <li key={photo.id} className="min-w-0">
            <button
              type="button"
              className={tileClass}
              aria-haspopup="dialog"
              aria-label={`Ampliar fotografia: ${photo.title}`}
              onClick={(event) => {
                triggerRef.current = event.currentTarget;
                setStartIndex(index);
                setOpen(true);
              }}
            >
              <span className="relative block aspect-[1.26] overflow-hidden rounded-xl border border-sand/70 bg-sand-soft sm:aspect-[1.48]">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 1280px) 285px, (min-width: 1024px) 24vw, 48vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transform-none"
                />
                <span className="absolute right-2 bottom-2 grid size-8 place-items-center rounded-full bg-white text-navy">
                  <Maximize2
                    aria-hidden
                    className="size-3.5"
                    strokeWidth={1.75}
                  />
                </span>
              </span>
              <MediaCaption media={photo} />
            </button>
          </li>
        ))}
      </ul>
      <PhotoViewer
        open={open}
        onOpenChange={setOpen}
        photos={photos}
        startIndex={startIndex}
        triggerRef={triggerRef}
      />
    </>
  );
}

function durationLabel(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
}

export function VideoGallery({
  videos,
}: {
  videos: PublishedMedia<TherapyVideo>[];
}) {
  if (!videos.length) {
    return (
      <EmptyNotice
        icon={Film}
        title="Nenhum vídeo disponível por enquanto."
        description="Os vídeos autorizados aparecerão aqui assim que a equipe compartilhar os registros."
      />
    );
  }

  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {videos.map((video) => (
        <li key={video.id} className="min-w-0">
          <Dialog>
            <DialogTrigger
              className={tileClass}
              aria-label={`${video.src ? "Abrir vídeo" : "Consultar registro de vídeo"}: ${video.title}`}
            >
              <span className="relative block aspect-[2.05] overflow-hidden rounded-xl border border-sand/70 bg-sand-soft">
                <Image
                  src={video.poster}
                  alt=""
                  fill
                  sizes="(min-width: 1280px) 385px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transform-none"
                />
                <span className="absolute right-3 bottom-3 flex min-h-9 items-center gap-1.5 rounded-full bg-navy-deep px-3 text-xs font-semibold text-white">
                  {video.src ? (
                    <>
                      <Play aria-hidden className="size-4" />{" "}
                      {video.durationSeconds !== undefined &&
                        durationLabel(video.durationSeconds)}
                    </>
                  ) : (
                    <>
                      <Film aria-hidden className="size-4" /> Prévia
                      demonstrativa{" "}
                      <ArrowUpRight aria-hidden className="size-3.5" />
                    </>
                  )}
                </span>
              </span>
              <MediaCaption media={video} />
            </DialogTrigger>
            <VideoPlayer video={video} />
          </Dialog>
        </li>
      ))}
    </ul>
  );
}
