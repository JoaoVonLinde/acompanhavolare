"use client";

import { useSyncExternalStore } from "react";
import { patientDemoDate } from "@/mocks/patient-demo";
import { patients as originalPatients } from "@/mocks/patients";
import type { Patient, PatientStatus } from "@/types/patient";
import {
  storedPatientsSchema,
  type PatientFormValues,
} from "../schemas/patient.schema";

const legacyStorageKey = "volare:demo:patients:v1";
const storageKey = "volare:demo:patients:v2";
const initialSnapshot = { patients: originalPatients, ready: false };
let snapshot = initialSnapshot;
const listeners = new Set<() => void>();

function publish(patients: Patient[]) {
  snapshot = { patients, ready: true };
  listeners.forEach((listener) => listener());
}

function readStoredPatients() {
  try {
    const current = window.localStorage.getItem(storageKey);
    const raw = current ?? window.localStorage.getItem(legacyStorageKey);
    const parsed =
      raw === null ? null : storedPatientsSchema.safeParse(JSON.parse(raw));
    if (!parsed?.success) return originalPatients;
    return current === null
      ? parsed.data.map((patient) =>
          patient.id === "laura" && !patient.guardianIds.includes("juliana")
            ? { ...patient, guardianIds: [...patient.guardianIds, "juliana"] }
            : patient,
        )
      : parsed.data;
  } catch {
    return originalPatients;
  }
}

function handleStorage(event: StorageEvent) {
  if ([storageKey, legacyStorageKey, null].includes(event.key))
    publish(readStoredPatients());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (listeners.size === 1) {
    window.addEventListener("storage", handleStorage);
    publish(readStoredPatients());
  }
  return () => {
    listeners.delete(listener);
    if (!listeners.size) window.removeEventListener("storage", handleStorage);
  };
}

function save(patients: Patient[]) {
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(patients));
  } catch {
    // Browser storage can be disabled. The demo still works in memory.
  }
  publish(patients);
}

function savePatient(values: PatientFormValues, id?: string) {
  const { patients } = snapshot;
  if (id) {
    save(
      patients.map((patient) =>
        patient.id === id
          ? { ...patient, ...values, updatedAt: patientDemoDate }
          : patient,
      ),
    );
    return;
  }
  const next =
    Math.max(0, ...patients.map(({ code }) => Number(code.slice(4)))) + 1;
  save([
    {
      ...values,
      id: `paciente-${next}`,
      code: `VOL-${String(next).padStart(4, "0")}`,
      createdAt: patientDemoDate,
      updatedAt: patientDemoDate,
    },
    ...patients,
  ]);
}

function setPatientStatus(id: string, status: PatientStatus) {
  save(
    snapshot.patients.map((patient) =>
      patient.id === id
        ? { ...patient, status, updatedAt: patientDemoDate }
        : patient,
    ),
  );
}

function restorePatients() {
  try {
    window.localStorage.removeItem(legacyStorageKey);
    window.localStorage.removeItem(storageKey);
  } catch {
    // Restore the current session even if browser storage is unavailable.
  }
  publish(originalPatients);
}

export function usePatients() {
  const current = useSyncExternalStore(
    subscribe,
    () => snapshot,
    () => initialSnapshot,
  );
  return { ...current, savePatient, setPatientStatus, restorePatients };
}
