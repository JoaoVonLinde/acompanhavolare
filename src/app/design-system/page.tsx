import type { Metadata } from "next";
import { InstitutionalHeader } from "@/components/shared/volare-brand";
import { PageHeader, SectionHeader } from "@/components/shared/primitives";
import { DesktopIndex, MobileIndex } from "./section-index";
import {
  Colors,
  Elevation,
  Iconography,
  Identity,
  Spacing,
  Typography,
} from "./foundations";
import { FormExamples } from "./form-examples";
import {
  Actions,
  Animations,
  Cards,
  Feedback,
  Navigation,
  Overlays,
  States,
  Statuses,
  TableExample,
} from "./examples";
import { sectionNumbers, sections } from "./sections";

export const metadata: Metadata = { title: "Design System" };

const examples = {
  identidade: Identity,
  cores: Colors,
  tipografia: Typography,
  espacamentos: Spacing,
  bordas: Elevation,
  iconografia: Iconography,
  botoes: Actions,
  formularios: FormExamples,
  cards: Cards,
  status: Statuses,
  tabelas: TableExample,
  navegacao: Navigation,
  overlays: Overlays,
  feedback: Feedback,
  estados: States,
  animacoes: Animations,
};

export default function DesignSystem() {
  return (
    <>
      <InstitutionalHeader className="sticky top-0 z-20 lg:static">
        <MobileIndex />
        <span className="hidden text-sm font-semibold text-muted-foreground lg:block">
          Diário Terapêutico Digital
        </span>
      </InstitutionalHeader>
      <div className="volare-container grid gap-8 py-6 md:py-8 lg:grid-cols-[15rem_minmax(0,1fr)] xl:gap-12">
        <DesktopIndex />
        <main
          id="conteudo"
          tabIndex={-1}
          className="min-w-0 scroll-mt-24 lg:scroll-mt-4"
        >
          <div className="relative isolate overflow-hidden rounded-xl border bg-primary px-5 py-10 text-primary-foreground sm:p-10 lg:py-12 xl:px-12">
            <div
              aria-hidden
              className="absolute -right-10 -bottom-20 -z-10 size-44 rounded-tl-[100%] border border-sage/30 sm:size-64"
            />
            <div
              aria-hidden
              className="absolute -right-16 -bottom-24 -z-10 size-44 rounded-tl-[100%] border border-sage/30 sm:size-64"
            />
            <div className="mb-5 h-1 w-12 rounded-sm bg-sage" aria-hidden />
            <PageHeader
              title="Design System"
              description="Identidade e componentes para o Diário Terapêutico Digital do Instituto Volare."
            />
          </div>
          {sections.map(([id, title, description]) => {
            const Example = examples[id];
            return (
              <section
                key={id}
                id={id}
                tabIndex={-1}
                aria-labelledby={`titulo-${id}`}
                className="scroll-mt-24 border-b py-10 md:py-12 lg:scroll-mt-4"
              >
                <SectionHeader
                  id={`titulo-${id}`}
                  number={sectionNumbers[id]}
                  title={title}
                  description={description}
                />
                <Example />
              </section>
            );
          })}
          <footer className="py-6 text-xs font-medium text-muted-foreground">
            Instituto Volare · Protótipo conceitual
          </footer>
        </main>
      </div>
    </>
  );
}
