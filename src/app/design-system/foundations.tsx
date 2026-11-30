import {
  ArrowUpRight,
  CalendarDays,
  Check,
  ClipboardList,
  CircleHelp,
  Search,
} from "lucide-react";
import { VolareBrand } from "@/components/shared/volare-brand";

export function Identity() {
  return (
    <div className="grid overflow-hidden rounded-xl border sm:grid-cols-2">
      <div className="flex min-h-36 items-center justify-center bg-surface p-6 text-primary">
        <VolareBrand />
      </div>
      <div className="flex min-h-36 items-center justify-center bg-primary p-6 text-primary-foreground">
        <VolareBrand />
      </div>
    </div>
  );
}

const palette = [
  ["Off-white", "offwhite", "#F7F6F2", "bg-offwhite"],
  ["Navy", "navy", "#1A3755", "bg-navy"],
  ["Sage", "sage", "#8FC3A6", "bg-sage"],
  ["Sand", "sand", "#DAD6CD", "bg-sand"],
  ["White", "white", "#FFFFFF", "bg-white"],
];
const semantic = [
  ["Fundo", "background", "bg-background"],
  ["Texto", "foreground", "bg-foreground"],
  ["Superfície", "surface", "bg-surface"],
  ["Superfície secundária", "surface-secondary", "bg-surface-secondary"],
  ["Ação primária", "primary", "bg-primary"],
  ["Ação secundária", "secondary", "bg-secondary"],
  ["Destaque", "accent", "bg-accent"],
  ["Atenuado", "muted", "bg-muted"],
  ["Texto secundário", "muted-foreground", "bg-muted-foreground"],
  ["Borda", "border", "bg-border"],
  ["Contorno de campo", "input", "bg-input"],
  ["Foco", "ring", "bg-ring"],
  ["Sucesso", "success", "bg-success"],
  ["Atenção", "warning", "bg-warning"],
  ["Erro", "error", "bg-error"],
  ["Informação", "information", "bg-information"],
  ["Desabilitado", "disabled", "bg-disabled"],
  ["Navegação lateral", "sidebar", "bg-sidebar"],
];

export function Colors() {
  return (
    <div className="space-y-6">
      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        {palette.map(([name, token, hex, color]) => (
          <div
            key={token}
            className="overflow-hidden rounded-lg border bg-surface"
          >
            <div className={`h-16 border-b ${color}`} aria-hidden />
            <div className="px-3 py-3">
              <dt className="text-sm font-semibold">{name}</dt>
              <dd className="mt-1 font-mono text-xs text-muted-foreground">
                {hex}
              </dd>
            </div>
          </div>
        ))}
      </dl>
      <dl className="grid gap-x-4 rounded-xl border bg-surface px-4 sm:grid-cols-2 xl:grid-cols-3">
        {semantic.map(([label, token, color]) => (
          <div
            key={token}
            className="grid grid-cols-[auto_1fr] items-center gap-x-3 border-b py-3 last:border-b-0"
          >
            <span
              className={`row-span-2 size-6 rounded-sm border ${color}`}
              aria-hidden
            />
            <dt className="text-sm font-semibold">{label}</dt>
            <dd className="text-xs text-muted-foreground">{token}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function Typography() {
  return (
    <div className="grid gap-4 rounded-xl border bg-surface p-5 sm:grid-cols-2 sm:p-6">
      <div>
        <p className="text-xs font-semibold text-muted-foreground">
          Fraunces · 500
        </p>
        <p className="mt-3 font-heading text-editorial">
          Acompanhamento terapêutico
        </p>
      </div>
      <div>
        <p className="text-xs font-semibold text-muted-foreground">
          Plus Jakarta Sans · 400 a 700
        </p>
        <p className="mt-3 text-xl leading-snug font-semibold">
          Resumo da sessão
        </p>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Consulte as atividades registradas e os próximos encontros.
        </p>
        <p className="mt-3 text-xs font-medium">Rótulos, datas e metadados</p>
      </div>
    </div>
  );
}

const spacing = [4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96];
export function Spacing() {
  return (
    <dl className="grid grid-cols-2 gap-4 rounded-xl border bg-surface p-4 sm:grid-cols-3 xl:grid-cols-4">
      {spacing.map((px) => (
        <div key={px}>
          <dt className="text-xs font-semibold tabular-nums">{px} px</dt>
          <dd
            aria-hidden
            className="mt-2 h-2 rounded-sm bg-sage"
            style={{ width: px }}
          />
        </div>
      ))}
    </dl>
  );
}

const elevations = [
  ["Detalhes", "4–6 px", "rounded-md"],
  ["Controles", "8 px", "rounded-lg"],
  ["Card em destaque", "12 px", "rounded-xl shadow-raised"],
  ["Menu flutuante", "8 px", "rounded-lg shadow-float"],
  ["Janela modal", "12 px", "rounded-xl shadow-overlay"],
];

export function Elevation() {
  return (
    <dl className="grid grid-cols-2 gap-4 rounded-xl border bg-surface-secondary p-4 sm:grid-cols-3 xl:grid-cols-5">
      {elevations.map(([label, value, styles]) => (
        <div key={label} className={`border bg-surface p-3 ${styles}`}>
          <dt className="text-xs font-semibold">{label}</dt>
          <dd className="mt-1 text-xs text-muted-foreground">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

const icons = [
  [Check, "Detalhe", 14],
  [Search, "Ação secundária", 16],
  [ArrowUpRight, "Botão", 18],
  [CalendarDays, "Navegação", 20],
  [CircleHelp, "Destaque", 24],
  [ClipboardList, "Estado especial", 32],
] as const;

export function Iconography() {
  return (
    <ul className="grid grid-cols-2 gap-4 rounded-xl border bg-surface p-4 sm:grid-cols-3 xl:grid-cols-6">
      {icons.map(([Icon, label, size]) => (
        <li key={label} className="space-y-2">
          <div className="flex h-8 items-center text-primary">
            <Icon aria-hidden size={size} strokeWidth={1.75} />
          </div>
          <p className="text-xs font-semibold">{label}</p>
          <p className="text-xs text-muted-foreground">{size} px</p>
        </li>
      ))}
    </ul>
  );
}
