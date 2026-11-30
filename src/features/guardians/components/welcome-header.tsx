import Image from "next/image";
import { Sprout } from "lucide-react";
import { StaggerContainer, StaggerItem } from "@/components/animations";

export function WelcomeHeader({
  guardianName,
  patientName,
}: {
  guardianName: string;
  patientName?: string;
}) {
  return (
    <header className="grid overflow-hidden rounded-[1.6rem] bg-sage-soft sm:rounded-[2rem] md:grid-cols-[1.12fr_1fr]">
      <StaggerContainer className="flex flex-col justify-center px-5 pt-6 pb-5 compact:px-6 md:px-8 md:py-8 lg:px-10 lg:py-10 xl:px-12">
        <StaggerItem className="mb-2.5 flex items-center gap-2 text-sm font-bold text-sage-deep sm:mb-4">
          <Sprout aria-hidden className="size-[18px]" strokeWidth={1.8} />
          Olá, {guardianName}!
        </StaggerItem>
        <StaggerItem>
          <h1 className="max-w-[13ch] font-heading text-[clamp(2.1rem,5.1vw,4.6rem)] leading-[0.99] font-medium tracking-[-0.057em] text-balance text-navy">
            Cada pequena conquista importa.
          </h1>
        </StaggerItem>
        <StaggerItem>
          <p
            className="mt-3 max-w-[33ch] text-sm leading-relaxed text-sage-deep sm:mt-5 sm:text-base"
            aria-live="polite"
          >
            {patientName
              ? `Acompanhe de perto cada etapa da evolução de ${patientName}.`
              : "Acompanhe os registros de cuidado neste espaço."}
          </p>
        </StaggerItem>
      </StaggerContainer>
      <div className="relative h-32 overflow-hidden bg-sand sm:h-44 md:h-full md:min-h-72">
        <Image
          src="/images/therapy/acolhimento.webp"
          alt="Cena ilustrativa de uma atividade de equilíbrio com apoio da fisioterapeuta"
          fill
          preload
          sizes="(min-width: 1280px) 565px, (min-width: 768px) 48vw, 100vw"
          className="object-cover object-[center_57%]"
        />
      </div>
    </header>
  );
}
