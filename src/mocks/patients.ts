import type { Patient, PatientStatus } from "@/types/patient";
import { extraFamilies, patientDemoDate } from "./patient-demo";
import { professionals } from "./professionals";

function mockPatient({
  id,
  number,
  fullName,
  birthDate,
  primaryGuardianId,
  primaryProfessionalId,
  status = "active",
  lastSessionDate,
  createdAt,
  otherGuardianId,
}: Pick<
  Patient,
  | "id"
  | "fullName"
  | "birthDate"
  | "primaryGuardianId"
  | "primaryProfessionalId"
  | "lastSessionDate"
  | "createdAt"
> & {
  number: number;
  status?: PatientStatus;
  otherGuardianId?: string;
}): Patient {
  return {
    id,
    code: `VOL-${String(number).padStart(4, "0")}`,
    fullName,
    birthDate,
    primaryGuardianId,
    guardianIds: otherGuardianId
      ? [primaryGuardianId, otherGuardianId]
      : [primaryGuardianId],
    primaryProfessionalId,
    professionalIds: [primaryProfessionalId],
    status,
    lastSessionDate,
    createdAt,
    updatedAt: createdAt,
  };
}

export const patientRecords = {
  helena: mockPatient({
    id: "helena",
    number: 1,
    fullName: "Helena Almeida",
    birthDate: "2020-04-12",
    primaryGuardianId: "juliana",
    otherGuardianId: "apoio-1",
    primaryProfessionalId: "mariana",
    lastSessionDate: patientDemoDate,
    createdAt: "2026-11-28",
  }),
  miguel: mockPatient({
    id: "miguel",
    number: 2,
    fullName: "Miguel Santos",
    birthDate: "2018-09-05",
    primaryGuardianId: "rafael",
    otherGuardianId: "apoio-2",
    primaryProfessionalId: "camila",
    lastSessionDate: "2026-11-27",
    createdAt: "2026-11-27",
  }),
  laura: mockPatient({
    id: "laura",
    number: 3,
    fullName: "Laura Martins",
    birthDate: "2021-02-18",
    primaryGuardianId: "patricia",
    otherGuardianId: "apoio-3",
    primaryProfessionalId: "mariana",
    lastSessionDate: "2026-11-26",
    createdAt: "2026-11-25",
  }),
  pedro: mockPatient({
    id: "pedro",
    number: 4,
    fullName: "Pedro Oliveira",
    birthDate: "2019-07-21",
    primaryGuardianId: "fernanda",
    otherGuardianId: "apoio-4",
    primaryProfessionalId: "beatriz",
    lastSessionDate: "2026-11-25",
    createdAt: "2026-11-24",
  }),
  sofia: mockPatient({
    id: "sofia",
    number: 5,
    fullName: "Sofia Ribeiro",
    birthDate: "2022-03-10",
    primaryGuardianId: "andre",
    otherGuardianId: "apoio-5",
    primaryProfessionalId: "camila",
    status: "inactive",
    lastSessionDate: "2026-10-16",
    createdAt: "2026-10-12",
  }),
};

const professionalIds = Object.keys(professionals);

export const patients: Patient[] = [
  ...Object.values(patientRecords),
  ...extraFamilies.map(([fullName], index) => {
    const number = index + 6;
    const day = String((index % 23) + 1).padStart(2, "0");
    const inactive = [12, 28, 45].includes(number);
    return mockPatient({
      id: `paciente-${number}`,
      number,
      fullName,
      birthDate: `${2026 - ((index * 7) % 18)}-${String((index % 11) + 1).padStart(2, "0")}-${day}`,
      primaryGuardianId: `familia-${index + 1}`,
      otherGuardianId: index < 5 ? `apoio-${number}` : undefined,
      primaryProfessionalId: professionalIds[index % professionalIds.length],
      status: inactive ? "inactive" : "active",
      lastSessionDate:
        index % 9 === 0 ? undefined : `2026-${inactive ? "10" : "11"}-${day}`,
      createdAt: `2026-${index % 2 ? "08" : "09"}-${day}`,
    });
  }),
];
