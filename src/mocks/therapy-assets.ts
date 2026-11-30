import type { TherapyPhoto } from "@/types/guardian";

const photoAssets = [
  [
    "acolhimento",
    "Equilíbrio com apoio",
    "Criança praticando equilíbrio com apoio da fisioterapeuta.",
    1200,
    800,
  ],
  [
    "terapia-1",
    "Base de equilíbrio",
    "Pés com meias sobre uma base de equilíbrio verde.",
    358,
    358,
  ],
  [
    "terapia-2",
    "Brincar e alcançar",
    "Mãos alcançando blocos de madeira sobre um tapete.",
    358,
    358,
  ],
  [
    "terapia-3",
    "Passos no percurso",
    "Pernas durante a passagem por um percurso com obstáculos baixos.",
    358,
    358,
  ],
  [
    "terapia-4",
    "Materiais de apoio",
    "Bolas de fisioterapia em um canto iluminado da clínica.",
    358,
    358,
  ],
  [
    "terapia-5",
    "Atividade com bola",
    "Mãos conduzindo uma bola macia durante a atividade.",
    358,
    358,
  ],
  [
    "terapia-6",
    "Apoios do percurso",
    "Pés sobre apoios texturizados de madeira.",
    358,
    358,
  ],
  [
    "terapia-7",
    "Explorando as argolas",
    "Mãos da fisioterapeuta organizando argolas.",
    358,
    358,
  ],
  [
    "terapia-8",
    "Caminho de equilíbrio",
    "Pernas seguindo uma linha marcada no chão da clínica.",
    358,
    358,
  ],
  [
    "terapia-9",
    "Alcance e atenção",
    "Mãos empilhando cilindros de madeira.",
    358,
    358,
  ],
  [
    "terapia-10",
    "Pequenos obstáculos",
    "Pés passando por cima de uma barra de espuma.",
    358,
    358,
  ],
  [
    "terapia-11",
    "Materiais da sessão",
    "Equipamentos terapêuticos organizados sobre um tapete.",
    358,
    358,
  ],
  [
    "terapia-12",
    "Percurso com apoio",
    "Trave baixa de madeira em uma sala iluminada.",
    358,
    358,
  ],
  [
    "equilibrio-vertical",
    "Prática de equilíbrio",
    "Enquadramento vertical de uma criança praticando equilíbrio com apoio.",
    640,
    800,
  ],
] as const;

export function photoAsset(
  index: number,
): Pick<
  TherapyPhoto,
  "src" | "title" | "description" | "alt" | "width" | "height"
> {
  const [file, title, description, width, height] =
    photoAssets[index % photoAssets.length];
  return {
    src: `/images/therapy/${file}.webp`,
    title,
    description,
    alt: description,
    width,
    height,
  };
}
