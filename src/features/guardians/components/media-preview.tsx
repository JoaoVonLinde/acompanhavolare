import Image from "next/image";
import { cn } from "@/lib/utils";
import type { TherapyMedia } from "@/types/guardian";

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
