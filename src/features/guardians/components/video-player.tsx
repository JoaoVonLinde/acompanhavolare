"use client";

import { useState } from "react";
import Image from "next/image";
import { Film } from "lucide-react";
import {
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { TherapyVideo } from "@/types/guardian";
import { longDate, type PublishedMedia } from "../lib/guardian-content";

export function VideoPlayer({
  video,
}: {
  video: PublishedMedia<TherapyVideo>;
}) {
  const [failed, setFailed] = useState(false);
  return (
    <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-2xl p-5 sm:max-w-2xl sm:p-7 [&>[data-slot=dialog-close]]:size-11">
      <DialogHeader className="pr-9">
        <DialogTitle className="text-2xl leading-tight text-navy">
          {video.title}
        </DialogTitle>
        <DialogDescription>
          {longDate(video.session.date)} · {video.session.title}
        </DialogDescription>
      </DialogHeader>
      {video.src && !failed ? (
        <video
          src={video.src}
          poster={video.poster}
          controls
          playsInline
          preload="metadata"
          onError={() => setFailed(true)}
          aria-label={video.title}
          className="max-h-[60dvh] w-full rounded-xl bg-navy-deep"
        />
      ) : (
        <div className="overflow-hidden rounded-xl bg-sage-soft">
          <div className="relative aspect-[2.25] bg-sand">
            <Image
              src={video.poster}
              alt=""
              fill
              sizes="(min-width: 640px) 600px, 90vw"
              className="object-cover"
            />
          </div>
          <div className="flex items-start gap-3 p-4">
            <Film
              aria-hidden
              className="mt-0.5 size-5 shrink-0 text-sage-deep"
            />
            <div>
              <p className="font-bold text-navy">
                Arquivo demonstrativo indisponível
              </p>
              <p className="mt-1 leading-relaxed text-muted-foreground">
                Este registro inclui a miniatura e a descrição da atividade.
              </p>
            </div>
          </div>
        </div>
      )}
      <p className="leading-relaxed text-muted-foreground">
        {video.description}
      </p>
    </DialogContent>
  );
}
