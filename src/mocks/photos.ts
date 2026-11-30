import type { TherapyPhoto } from "@/types/guardian";
import { sessionRecords } from "./sessions";
import { photoAsset } from "./therapy-assets";
import { mediaRecord, therapyMediaDemo } from "./therapy-media-demo";

export const photos: TherapyPhoto[] = [
  ...therapyMediaDemo.flatMap(([session, count, , start]) =>
    Array.from({ length: count }, (_, index): TherapyPhoto => ({
      ...mediaRecord(session, index * 2),
      ...photoAsset(start + index),
      id: `foto-${session.id}-${index + 1}`,
      type: "photo",
    })),
  ),
  {
    ...mediaRecord(sessionRecords.laura18, 1000),
    ...photoAsset(11),
    id: "foto-laura-restrita",
    type: "photo",
    guardianVisible: false,
  },
];
