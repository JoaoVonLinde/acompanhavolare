import type { Patient, PatientStatus } from "@/types/patient";
import { getAge, matchesPatient } from "./patient-utils";

export const ageRanges = {
  "0-3": [0, 3],
  "4-6": [4, 6],
  "7-12": [7, 12],
  "13-17": [13, 17],
} as const;

export type PatientFilters = {
  status: "all" | PatientStatus;
  professional: string;
  age: "all" | keyof typeof ageRanges;
};

export const defaultFilters: PatientFilters = {
  status: "all",
  professional: "all",
  age: "all",
};

export const patientSortColumns = {
  name: "Paciente",
  age: "Idade",
  session: "Última sessão",
  status: "Status",
} as const;
export type SortColumn = keyof typeof patientSortColumns;
export type PatientSort = {
  column: SortColumn;
  direction: "ascending" | "descending";
};

export function filterPatients(
  patients: Patient[],
  query: string,
  filters: PatientFilters,
  sort: PatientSort,
) {
  const range = filters.age === "all" ? null : ageRanges[filters.age];
  return patients
    .filter((patient) => {
      const age = getAge(patient.birthDate);
      return (
        (filters.status === "all" || patient.status === filters.status) &&
        (filters.professional === "all" ||
          patient.professionalIds.includes(filters.professional)) &&
        (!range || (age >= range[0] && age <= range[1])) &&
        (!query.trim() || matchesPatient(patient, query))
      );
    })
    .sort((a, b) => {
      const byName = a.fullName.localeCompare(b.fullName, "pt-BR");
      if (
        sort.column === "session" &&
        Boolean(a.lastSessionDate) !== Boolean(b.lastSessionDate)
      ) {
        return a.lastSessionDate ? -1 : 1;
      }
      const comparisons = {
        name: byName,
        age: getAge(a.birthDate) - getAge(b.birthDate),
        session: (a.lastSessionDate ?? "").localeCompare(
          b.lastSessionDate ?? "",
        ),
        status: a.status.localeCompare(b.status),
      };
      return (
        comparisons[sort.column] * (sort.direction === "ascending" ? 1 : -1) ||
        byName
      );
    });
}
