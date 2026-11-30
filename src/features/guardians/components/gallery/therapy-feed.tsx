"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { Images } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import type { PublishedSession } from "@/types/guardian";
import { EmptyNotice } from "../guardian-ui";
import { FeedPublication, SessionAlbum } from "./feed-publication";
import { MediaThumbnail, pauseTherapyVideo } from "./media-items";
import type { MediaSelection } from "./media-lightbox";

export type GalleryView = "feed" | "grid" | "album";
const MediaLightbox = dynamic(() => import("./media-lightbox"));

export function TherapyFeed({
  records,
  view,
}: {
  records: PublishedSession[];
  view: GalleryView;
}) {
  const reduce = useReducedMotion();
  const [limit, setLimit] = useState(0);
  const [selection, setSelection] = useState<MediaSelection>();
  const [open, setOpen] = useState(false);
  const grid = view === "grid";
  const batch = grid ? 24 : 4;
  const visible = limit || batch;
  const media = grid
    ? records.flatMap((record) =>
        record.media.map((item, index) => ({ item, record, index })),
      )
    : [];
  const total = grid ? media.length : records.length;

  function showMedia(record: PublishedSession, index: number) {
    if (!record.media[index]) return;
    pauseTherapyVideo();
    const trigger =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    setSelection({
      media: record.media,
      session: record.session,
      index,
      trigger,
    });
    setOpen(true);
  }

  return (
    <>
      <motion.div
        initial={reduce ? false : { opacity: 0.82, y: grid ? 3 : 7 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduce ? 0 : 0.24 }}
        className="space-y-5"
      >
        {total === 0 ? (
          <EmptyNotice
            icon={Images}
            title="Nenhuma mídia encontrada"
            description="Altere os filtros para consultar fotografias e vídeos disponibilizados pela clínica."
          />
        ) : grid ? (
          <div className="grid grid-cols-3 gap-1 overflow-hidden rounded-2xl border border-sand bg-sand max-[360px]:grid-cols-2 sm:grid-cols-4 sm:gap-1.5 lg:grid-cols-5">
            {media.slice(0, visible).map(({ item, record, index }) => (
              <MediaThumbnail
                key={item.id}
                media={item}
                open={() => showMedia(record, index)}
                className="aspect-square"
              />
            ))}
          </div>
        ) : (
          records.slice(0, visible).map((record) => {
            const select = (index: number) => showMedia(record, index);
            return view === "album" ? (
              <SessionAlbum
                key={record.session.id}
                record={record}
                open={select}
              />
            ) : (
              <FeedPublication
                key={record.session.id}
                record={record}
                open={select}
              />
            );
          })
        )}
        {visible < total && (
          <motion.div
            layout={reduce ? false : "position"}
            transition={{ duration: 0.2 }}
            className="flex justify-center"
          >
            <button
              type="button"
              onClick={() => setLimit(visible + batch)}
              className="min-h-11 rounded-full border border-sand bg-surface px-5 text-sm font-bold text-navy hover:bg-sage-soft"
            >
              {grid
                ? "Carregar mais mídias"
                : view === "album"
                  ? "Carregar mais álbuns"
                  : "Carregar mais publicações"}
            </button>
          </motion.div>
        )}
      </motion.div>
      {selection && (
        <MediaLightbox
          selection={selection}
          open={open}
          close={() => {
            pauseTherapyVideo();
            setOpen(false);
          }}
          exited={() => {
            selection.trigger?.focus({ preventScroll: true });
            setSelection(undefined);
          }}
        />
      )}
    </>
  );
}
