import type { Professional } from "@/types/dashboard";

export const professionals = {
  mariana: { id: "mariana", name: "Mariana Costa" },
  camila: { id: "camila", name: "Camila Ribeiro" },
  beatriz: { id: "beatriz", name: "Beatriz Lima" },
} as const satisfies Record<string, Professional>;
