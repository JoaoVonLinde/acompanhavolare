import type { TherapyVideo } from "@/types/guardian";
import { photoAsset } from "./therapy-assets";
import { mediaRecord, therapyMediaDemo } from "./therapy-media-demo";

const clips = [
  { file: "equilibrio", asset: 0, durationSeconds: 6, width: 640, height: 360 },
  { file: "materiais", asset: 4, durationSeconds: 7, width: 360, height: 640 },
  {
    file: "coordenacao",
    asset: 2,
    durationSeconds: 5,
    width: 640,
    height: 360,
  },
];

export const videos = therapyMediaDemo.flatMap(([session, , count, start]) =>
  Array.from({ length: count }, (_, index): TherapyVideo => {
    const clip = clips[(start + index) % clips.length];
    const asset = photoAsset(clip.asset);
    return {
      ...mediaRecord(session, index * 4 + 1),
      id: `video-${session.id}-${index + 1}`,
      type: "video",
      title: asset.title,
      description: `Clipe demonstrativo animado a partir de uma fotografia fictícia. ${asset.description}`,
      poster: asset.src,
      width: clip.width,
      height: clip.height,
      src: index % 7 === 6 ? undefined : `/videos/therapy/${clip.file}.mp4`,
      durationSeconds: index % 7 === 6 ? undefined : clip.durationSeconds,
    };
  }),
);
