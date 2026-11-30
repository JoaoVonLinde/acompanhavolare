const months = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro",
];

export const filterField =
  "block min-h-10 w-full min-w-0 rounded-xl border border-sand bg-surface px-2.5 text-sm text-navy transition-colors focus-visible:border-sage-deep focus-visible:outline-sage-deep";
const periodField = `${filterField} max-[360px]:px-1.5 max-[360px]:text-xs`;

export function monthLabel(value: string) {
  const [year, month] = value.split("-");
  return `${months[Number(month) - 1]} de ${year}`;
}

export function PeriodFields({
  years,
  month,
  year,
  onMonth,
  onYear,
}: {
  years: string[];
  month: string;
  year: string;
  onMonth: (value: string) => void;
  onYear: (value: string) => void;
}) {
  const options = [...new Set(year ? [...years, year] : years)]
    .sort()
    .reverse();
  return (
    <>
      <label className="block min-w-0 space-y-1 text-xs font-bold text-navy">
        <span>Mês</span>
        <select
          className={periodField}
          value={month}
          onChange={(event) => onMonth(event.target.value)}
        >
          <option value="">Todos</option>
          {months.map((label, index) => (
            <option key={label} value={String(index + 1).padStart(2, "0")}>
              {label}
            </option>
          ))}
        </select>
      </label>
      <label className="block min-w-0 space-y-1 text-xs font-bold text-navy">
        <span>Ano</span>
        <select
          className={periodField}
          value={year}
          onChange={(event) => onYear(event.target.value)}
        >
          <option value="">Todos</option>
          {options.map((label) => (
            <option key={label} value={label}>
              {label}
            </option>
          ))}
        </select>
      </label>
    </>
  );
}
