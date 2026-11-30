"use client";

import { UsersRound } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useGuardian } from "../hooks/use-guardian";

export function PatientSelector() {
  const { patients, patient, selectPatient } = useGuardian();
  if (!patient) return null;

  return (
    <Select
      items={patients.map(({ id, fullName }) => ({
        value: id,
        label: fullName,
      }))}
      value={patient.id}
      onValueChange={(id) => {
        if (id) selectPatient(id);
      }}
    >
      <SelectTrigger
        aria-label="Paciente em acompanhamento"
        className="max-w-full gap-2 rounded-full border-sand px-3.5 font-semibold text-navy"
      >
        <UsersRound
          aria-hidden
          className="size-4 text-sage-deep"
          strokeWidth={1.7}
        />
        <SelectValue />
      </SelectTrigger>
      <SelectContent
        alignItemWithTrigger={false}
        align="end"
        className="min-w-52"
      >
        {patients.map(({ id, fullName }) => (
          <SelectItem key={id} value={id} className="min-h-11">
            {fullName}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
