import type { Patient } from "@/types/dashboard";
import { guardians } from "./guardians";
import { professionals } from "./professionals";

const patientRecords = {
  helena: {
    id: "helena",
    name: "Helena Almeida",
    initials: "HA",
    age: 6,
    guardianId: guardians.juliana.id,
    professionalId: professionals.mariana.id,
    lastSession: "2026-11-30",
    status: "Ativo",
    avatarTone: "sage",
  },
  miguel: {
    id: "miguel",
    name: "Miguel Santos",
    initials: "MS",
    age: 8,
    guardianId: guardians.rafael.id,
    professionalId: professionals.camila.id,
    lastSession: "2026-11-27",
    status: "Ativo",
    avatarTone: "navy",
  },
  laura: {
    id: "laura",
    name: "Laura Martins",
    initials: "LM",
    age: 5,
    guardianId: guardians.patricia.id,
    professionalId: professionals.mariana.id,
    lastSession: "2026-11-26",
    status: "Ativo",
    avatarTone: "rose",
  },
  pedro: {
    id: "pedro",
    name: "Pedro Oliveira",
    initials: "PO",
    age: 7,
    guardianId: guardians.fernanda.id,
    professionalId: professionals.beatriz.id,
    lastSession: "2026-11-25",
    status: "Ativo",
    avatarTone: "amber",
  },
  sofia: {
    id: "sofia",
    name: "Sofia Ribeiro",
    initials: "SR",
    age: 4,
    guardianId: guardians.andre.id,
    professionalId: professionals.camila.id,
    lastSession: "2026-10-16",
    status: "Inativo",
    avatarTone: "sand",
  },
} as const satisfies Record<
  string,
  Patient & {
    guardianId: keyof typeof guardians;
    professionalId: keyof typeof professionals;
  }
>;

export { patientRecords };
export const patients = Object.values(patientRecords).map((patient) => ({
  ...patient,
  guardian: guardians[patient.guardianId],
  professional: professionals[patient.professionalId],
}));
