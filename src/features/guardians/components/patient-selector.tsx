"use client";

import { UsersRound } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { useGuardian } from "../hooks/use-guardian";

export function PatientSelector({
  onSelect,
  onDark,
}: { onSelect?: () => void; onDark?: boolean } = {}) {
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
        if (id && id !== patient.id) {
          onSelect?.();
          selectPatient(id);
        }
      }}
    >
      <SelectTrigger
        aria-label="Paciente em acompanhamento"
        className={cn(
          "max-w-full gap-2 rounded-full border-sand px-3.5 font-semibold text-navy",
          onDark &&
            "border-white/35 bg-white/10 text-white hover:not-disabled:border-sage [&_svg]:text-sage",
        )}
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
