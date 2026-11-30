export type PatientStatus = "active" | "inactive";

export interface Patient {
  id: string;
  code: string;
  fullName: string;
  birthDate: string;
  guardianIds: string[];
  primaryGuardianId: string;
  professionalIds: string[];
  primaryProfessionalId: string;
  status: PatientStatus;
  lastSessionDate?: string;
  administrativeNotes?: string;
  createdAt: string;
  updatedAt: string;
}
