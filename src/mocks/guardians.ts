import type { Guardian } from "@/types/dashboard";

export const guardians = {
  juliana: { id: "juliana", name: "Juliana Almeida" },
  rafael: { id: "rafael", name: "Rafael Santos" },
  patricia: { id: "patricia", name: "Patrícia Martins" },
  fernanda: { id: "fernanda", name: "Fernanda Oliveira" },
  andre: { id: "andre", name: "André Ribeiro" },
} as const satisfies Record<string, Guardian>;
