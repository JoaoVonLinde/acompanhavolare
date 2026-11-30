import { FadeIn } from "@/components/animations";

export function AuthVisualPanel() {
  return (
    <FadeIn
      timing="special"
      className="hidden min-w-0 p-4 pl-0 lg:flex xl:p-5 xl:pl-0"
    >
      <aside
        aria-labelledby="volare-editorial-title"
        className="relative isolate flex w-full flex-col overflow-hidden rounded-xl bg-navy text-offwhite"
      >
        <div
          aria-hidden
          className="min-h-60 flex-1 bg-[url('/illustrations/pequenas-conquistas.svg')] bg-cover bg-center"
        />
        <div className="relative px-[clamp(2rem,4.5vw,6rem)] pt-5 pb-[clamp(2.25rem,4.5vw,5.5rem)]">
          <div aria-hidden className="mb-6 flex items-center gap-3">
            <span className="h-px w-12 bg-sage" />
            <span className="size-1 rounded-full bg-sage" />
          </div>
          <h2
            id="volare-editorial-title"
            className="font-heading text-[clamp(2.75rem,4.6vw,5.5rem)] leading-[0.98] font-medium tracking-[-0.045em]"
          >
            Cada pequena
            <br />
            <span className="text-sage">conquista importa.</span>
          </h2>
          <p className="mt-5 max-w-[34ch] text-sm leading-relaxed text-offwhite sm:text-base">
            Acompanhando juntos cada etapa da evolução terapêutica.
          </p>
        </div>
      </aside>
    </FadeIn>
  );
}
