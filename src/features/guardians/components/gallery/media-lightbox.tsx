"use client";

import { useMemo } from "react";
import { useReducedMotion } from "motion/react";
import Lightbox, {
  useLightboxState,
  type Slide,
} from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import type {
  TherapyMedia,
  TherapySession,
  TherapyVideo,
} from "@/types/guardian";
import { longDate } from "../../lib/guardian-content";
import { InlineVideoPlayer, pauseTherapyVideo } from "./media-items";
import { MediaPreview } from "../media-preview";
import "yet-another-react-lightbox/styles.css";

declare module "yet-another-react-lightbox" {
  interface SlideTypes {
    therapyVideo: { type: "therapyVideo"; media: TherapyVideo };
  }
}

export interface MediaSelection {
  media: TherapyMedia[];
  session: TherapySession;
  index: number;
  trigger: HTMLElement | null;
}

function MediaDetails({ selection }: { selection: MediaSelection }) {
  const { currentIndex } = useLightboxState();
  const item = selection.media[currentIndex];
  if (!item) return null;

  return (
    <div
      aria-live="polite"
      className="pointer-events-none absolute inset-x-0 bottom-0 bg-navy-deep/95 px-4 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] text-center text-white sm:px-14"
    >
      <p className="text-xs font-bold text-sage tabular-nums">
        {item.type === "photo" ? "Fotografia" : "Vídeo"} {currentIndex + 1} de{" "}
        {selection.media.length}
      </p>
      <p className="mt-0.5 font-heading text-lg leading-tight sm:text-xl">
        {item.title}
      </p>
      <p className="mt-1 text-xs text-white/85">
        <time dateTime={item.createdAt}>{longDate(item.createdAt)}</time> ·{" "}
        {selection.session.title}
      </p>
      <p className="mx-auto mt-1 max-w-2xl text-xs leading-relaxed text-white/80 sm:text-sm">
        {item.description}
      </p>
    </div>
  );
}

export default function MediaLightbox({
  selection,
  open,
  close,
  exited,
}: {
  selection: MediaSelection;
  open: boolean;
  close: () => void;
  exited: () => void;
}) {
  const reduced = useReducedMotion();
  const slides = useMemo(
    () =>
      selection.media.map((item): Slide =>
        item.type === "photo"
          ? {
              src: item.src,
              alt: item.alt,
              width: item.width,
              height: item.height,
            }
          : { type: "therapyVideo", media: item },
      ),
    [selection.media],
  );

  return (
    <Lightbox
      open={open}
      close={close}
      index={selection.index}
      slides={slides}
      plugins={[Zoom]}
      zoom={{ maxZoomPixelRatio: 3 }}
      carousel={{
        finite: true,
        preload: 1,
        padding: 18,
        imageProps: { style: { maxHeight: "calc(100dvh - 11rem)" } },
      }}
      controller={{ aria: true }}
      animation={{
        fade: reduced ? 0 : 200,
        swipe: reduced ? 0 : 250,
        zoom: reduced ? 0 : 200,
      }}
      on={{ exiting: pauseTherapyVideo, exited }}
      labels={{
        Close: "Fechar visualizador",
        Previous: "Mídia anterior",
        Next: "Próxima mídia",
        Slide: "mídia",
        Carousel: "carrossel",
        Lightbox: "Visualizador de mídias",
        "Photo gallery": "Mídias da sessão",
        "{index} of {total}": "{index} de {total}",
        "Zoom in": "Ampliar fotografia",
        "Zoom out": "Reduzir fotografia",
      }}
      styles={{
        container: { backgroundColor: "var(--navy-deep)" },
        slide: { paddingBottom: "3.5rem" },
        navigationPrev: {
          backgroundColor: "rgb(15 32 49 / .75)",
          borderRadius: "999px",
          padding: "8px",
          left: "8px",
        },
        navigationNext: {
          backgroundColor: "rgb(15 32 49 / .75)",
          borderRadius: "999px",
          padding: "8px",
          right: "8px",
        },
      }}
      render={{
        controls: () => <MediaDetails selection={selection} />,
        slide: ({ slide, offset, rect }) => {
          if (slide.type !== "therapyVideo") return undefined;
          const { media } = slide;
          const ratio = (media.width ?? 16) / (media.height ?? 9);
          return (
            <div
              className="relative mx-auto max-h-[calc(100dvh-11rem)] max-w-full overflow-hidden rounded-xl"
              style={{
                aspectRatio: ratio,
                width: Math.min(rect.width, rect.height * ratio, 1100),
              }}
            >
              {offset === 0 && open ? (
                <InlineVideoPlayer key={media.id} media={media} eager />
              ) : (
                <MediaPreview
                  media={media}
                  sizes="(min-width: 768px) 1000px, 100vw"
                  className="object-contain"
                />
              )}
            </div>
          );
        },
      }}
    />
  );
}
