import type { Guardian } from "@/types/dashboard";
import { extraFamilies } from "./patient-demo";

const additionalGuardians = [
  "Leila Almeida",
  "Eduardo Santos",
  "Roberta Martins",
  "Felipe Oliveira",
  "Paula Ribeiro",
  "Diogo Vieira",
  "Sueli Mendes",
  "Raul Duarte",
  "Helga Rocha",
  "Tiago Cardoso",
];

function indexedGuardians(prefix: string, names: readonly string[]) {
  return Object.fromEntries(
    names.map((name, index) => {
      const id = `${prefix}-${index + 1}`;
      return [id, { id, name }];
    }),
  );
}

export const guardians: Record<string, Guardian> = {
  juliana: { id: "juliana", name: "Juliana Almeida" },
  rafael: { id: "rafael", name: "Rafael Santos" },
  patricia: { id: "patricia", name: "Patrícia Martins" },
  fernanda: { id: "fernanda", name: "Fernanda Oliveira" },
  andre: { id: "andre", name: "André Ribeiro" },
  ...indexedGuardians(
    "familia",
    extraFamilies.map(([, name]) => name),
  ),
  ...indexedGuardians("apoio", additionalGuardians),
};
