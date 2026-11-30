import { normalizeSearch } from "@/components/layout/admin/search-text";
import { guardians } from "@/mocks/guardians";
import { patientDemoDate } from "@/mocks/patient-demo";
import { professionals } from "@/mocks/professionals";
import type { Patient } from "@/types/patient";

export const patientsPath = "/admin/pacientes";

export function patientPath(id: string, history = false) {
  return `${patientsPath}/${encodeURIComponent(id)}${history ? "?tab=historico" : ""}`;
}

export function getAge(birthDate: string) {
  const yearDifference =
    Number(patientDemoDate.slice(0, 4)) - Number(birthDate.slice(0, 4));
  return yearDifference - Number(patientDemoDate.slice(5) < birthDate.slice(5));
}

export function ageLabel(birthDate: string) {
  const age = getAge(birthDate);
  return age === 1 ? "1 ano" : `${age} anos`;
}

export function displayDate(date?: string) {
  return date ? date.slice(0, 10).split("-").reverse().join("/") : "—";
}

export function matchesPatient(patient: Patient, query: string) {
  const term = normalizeSearch(query);
  return [
    patient.fullName,
    patient.code,
    ...patient.guardianIds.map((id) => guardians[id]?.name ?? ""),
    ...patient.professionalIds.map((id) => professionals[id]?.name ?? ""),
  ].some((value) => normalizeSearch(value).includes(term));
}
