"use client";

import Link from "next/link";
import { ArrowUpRight, CalendarDays, Images } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { professionals } from "@/mocks/professionals";
import type { PublishedSession } from "@/types/guardian";
import {
  initials,
  longDate,
  mediaLabel,
  sessionHref,
} from "../../lib/guardian-content";
import { ActionLink } from "../guardian-ui";
import { MediaPreview } from "../media-preview";
import { MediaCarousel, type OpenMedia } from "./media-carousel";

const publicationStyle =
  "min-w-0 overflow-hidden rounded-[1.4rem] border border-sand bg-surface shadow-[0_2px_10px_#1a375508]";

export function FeedPublication({
  record,
  open,
}: {
  record: PublishedSession;
  open: OpenMedia;
}) {
  const { session, media } = record;
  const name = professionals[session.professionalId]?.name ?? "Equipe Volare";
  return (
    <article className={publicationStyle} aria-label={session.title}>
      <header className="flex items-center gap-3 px-4 py-3.5 sm:px-5 sm:py-4">
        <Avatar size="lg" className="size-11" aria-hidden>
          <AvatarFallback className="bg-sage-soft font-heading text-base text-sage-deep">
            {initials(name)}
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-bold text-navy">{name}</p>
          <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
            Fisioterapeuta ·{" "}
            <time dateTime={session.createdAt}>
              {longDate(session.createdAt)}
            </time>
          </p>
          <p className="mt-0.5 text-xs font-semibold text-sage-deep">
            {session.title}
          </p>
        </div>
      </header>
      <MediaCarousel media={media} open={open} />
      <footer className="px-4 pt-2 pb-2 sm:px-5 sm:pb-3">
        <p className="flex items-center gap-1.5 text-xs font-semibold text-sage-deep">
          <Images aria-hidden className="size-4 shrink-0" /> {mediaLabel(media)}
        </p>
        <h2 className="mt-2 font-heading text-[1.65rem] leading-tight tracking-tight text-navy sm:text-[1.85rem]">
          {session.title}
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
          {session.summary ?? media[0]?.description}
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-x-4 border-t border-sand/80">
          <ActionLink href={sessionHref(session.id)}>
            Consultar atendimento
          </ActionLink>
          <button
            type="button"
            onClick={() => open(0)}
            className="inline-flex min-h-11 items-center gap-1.5 rounded text-sm font-bold text-navy hover:underline"
          >
            Visualizar todas as mídias{" "}
            <ArrowUpRight aria-hidden className="size-4" />
          </button>
        </div>
      </footer>
    </article>
  );
}

export function SessionAlbum({
  record,
  open,
}: {
  record: PublishedSession;
  open: OpenMedia;
}) {
  const { session, media } = record;
  return (
    <article
      className={`${publicationStyle} grid grid-cols-[minmax(0,1fr)_minmax(4.5rem,28%)]`}
    >
      <div className="p-4 sm:p-5">
        <p className="flex items-center gap-1.5 text-xs font-bold text-sage-deep">
          <CalendarDays aria-hidden className="size-4 shrink-0" />{" "}
          <time dateTime={session.date}>{longDate(session.date)}</time>
        </p>
        <h2 className="mt-2 font-heading text-xl leading-tight text-navy sm:text-2xl">
          {session.title}
        </h2>
        <p className="mt-1.5 text-sm text-muted-foreground">
          {mediaLabel(media)}
        </p>
        <button
          type="button"
          onClick={() => open(0)}
          className="mt-1 inline-flex min-h-10 items-center gap-1.5 rounded text-sm font-bold text-sage-deep hover:underline"
        >
          Visualizar álbum{" "}
          <ArrowUpRight aria-hidden className="size-4 shrink-0" />
        </button>
        <Link
          href={sessionHref(session.id)}
          className="block w-fit rounded text-xs font-semibold text-navy hover:underline"
        >
          Consultar atendimento
        </Link>
      </div>
      <div className="relative bg-sage-soft">
        <MediaPreview media={media[0]} sizes="220px" />
      </div>
    </article>
  );
}
