"use client";

import {
  createContext,
  useContext,
  useMemo,
  useSyncExternalStore,
} from "react";
import { usePatients } from "@/features/patients/hooks/use-patients";
import { demoGuardianId } from "@/mocks/auth";
import { guardians } from "@/mocks/guardians";
import type { Patient } from "@/types/patient";
import { getGuardianContent, linkedPatients } from "../lib/guardian-content";

const storageKey = "volare.demo.guardian.patient";
const eventName = "volare:guardian-patient";
let inMemorySelection: string | null = null;

function readSelection() {
  try {
    return sessionStorage.getItem(storageKey);
  } catch {
    return inMemorySelection;
  }
}

function subscribe(listener: () => void) {
  window.addEventListener(eventName, listener);
  return () => window.removeEventListener(eventName, listener);
}

function storeSelection(id: string | null) {
  inMemorySelection = id;
  try {
    if (id) sessionStorage.setItem(storageKey, id);
    else sessionStorage.removeItem(storageKey);
  } catch {
    // Keep the selection available for the current visit.
  }
  window.dispatchEvent(new Event(eventName));
}

export function resetGuardianSelection() {
  storeSelection(null);
}

const guardian = guardians[demoGuardianId];
const GuardianContext = createContext<{
  guardian: typeof guardian;
  patients: Patient[];
  patient?: Patient;
  selectPatient: (id: string) => void;
  content: ReturnType<typeof getGuardianContent>;
} | null>(null);

export function GuardianProvider({ children }: { children: React.ReactNode }) {
  const { patients } = usePatients();
  const selected = useSyncExternalStore(subscribe, readSelection, () => null);
  const linked = linkedPatients(patients, guardian.id);
  const patient = linked.find(({ id }) => id === selected) ?? linked[0];
  const content = useMemo(
    () => getGuardianContent(guardian.id, patient),
    [patient],
  );

  function selectPatient(id: string) {
    if (linked.some((patient) => patient.id === id)) storeSelection(id);
  }

  return (
    <GuardianContext.Provider
      value={{
        guardian,
        patients: linked,
        patient,
        selectPatient,
        content,
      }}
    >
      {children}
    </GuardianContext.Provider>
  );
}

export function useGuardian() {
  const context = useContext(GuardianContext);
  if (!context) throw new Error("GuardianProvider ausente");
  return context;
}
