import Link from "next/link";
import {
  ClipboardPlus,
  ContactRound,
  Images,
  UserRoundPlus,
} from "lucide-react";
import { adminModules } from "@/components/layout/admin/admin-navigation";

const actions = [
  {
    title: "Cadastrar paciente",
    path: `${adminModules.pacientes.path}?acao=novo`,
    Icon: UserRoundPlus,
  },
  {
    title: "Registrar sessão",
    path: adminModules.sessoes.path,
    Icon: ClipboardPlus,
  },
  {
    title: "Gerenciar responsáveis",
    path: adminModules.responsaveis.path,
    Icon: ContactRound,
  },
  { title: "Gerenciar mídias", path: adminModules.galeria.path, Icon: Images },
];

export function QuickActions() {
  return (
    <section
      aria-labelledby="quick-actions-title"
      className="xl:flex xl:items-center xl:gap-5"
    >
      <h2
        id="quick-actions-title"
        className="mb-2.5 shrink-0 text-base font-bold tracking-[-0.02em] text-navy xl:mb-0"
      >
        Acesso rápido
      </h2>
      <ul className="grid min-w-0 flex-1 grid-cols-2 gap-2.5 lg:grid-cols-4 xl:gap-3">
        {actions.map(({ title, path, Icon }) => (
          <li key={path} className="min-w-0">
            <Link
              href={path}
              className="flex h-full min-h-11 items-center gap-2 rounded-lg border border-border/80 bg-surface px-2.5 py-2 text-xs leading-snug font-semibold text-navy transition-[background-color,border-color,translate] duration-(--time-hover) ease-volare hover:border-sage hover:bg-sage-soft/50 active:translate-y-px active:duration-(--time-click) sm:px-3 sm:text-[0.8125rem]"
            >
              <Icon
                aria-hidden
                className="size-[17px] shrink-0 text-sage-deep"
                strokeWidth={1.75}
              />
              <span>{title}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
