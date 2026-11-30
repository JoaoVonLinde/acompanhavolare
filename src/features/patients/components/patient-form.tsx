"use client";

import { useId, useRef, type ReactNode } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check, ChevronsUpDown } from "lucide-react";
import { useForm, useWatch } from "react-hook-form";
import { normalizeSearch } from "@/components/layout/admin/search-text";
import { FormField } from "@/components/shared/primitives";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";
import { guardians } from "@/mocks/guardians";
import { patientDemoDate } from "@/mocks/patient-demo";
import { professionals } from "@/mocks/professionals";
import type { Patient } from "@/types/patient";
import { ageLabel, getAge } from "../lib/patient-utils";
import {
  notesLimit,
  patientFormSchema,
  type PatientFormValues,
} from "../schemas/patient.schema";

const selectClass =
  "h-10 w-full min-w-0 rounded-md border border-input bg-surface px-2.5 text-base text-navy focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 sm:text-sm";
const sheetClass =
  "gap-0 overflow-hidden duration-[250ms] data-[side=right]:w-full data-[side=right]:sm:max-w-[35rem]";

function FormSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <fieldset className="min-w-0 space-y-3.5 border-b border-border/80 pb-5 last:border-0 last:pb-0">
      <legend className="mb-3 text-sm font-bold text-navy">{title}</legend>
      {children}
    </fieldset>
  );
}

function LinkedPeople({
  people,
  ids,
  primary,
  onChange,
  onPrimary,
  label,
  primaryLabel,
  error,
  primaryError,
}: {
  people: Record<string, { id: string; name: string }>;
  ids: string[];
  primary: string;
  onChange: (ids: string[], primary: string) => void;
  onPrimary: (id: string) => void;
  label: string;
  primaryLabel: string;
  error?: string;
  primaryError?: string;
}) {
  const id = useId();
  const searchRef = useRef<HTMLInputElement>(null);
  const options = Object.values(people).sort((a, b) =>
    a.name.localeCompare(b.name, "pt-BR"),
  );

  return (
    <>
      <FormField id={id} label={label} error={error}>
        <Popover>
          <PopoverTrigger
            render={
              <Button
                id={id}
                type="button"
                variant="outline"
                className="h-10 w-full justify-between border-input px-3"
                aria-invalid={Boolean(error)}
                aria-describedby={
                  error
                    ? `${id}-error`
                    : ids.length
                      ? `${id}-selection`
                      : undefined
                }
              />
            }
          >
            {ids.length
              ? `${ids.length} ${ids.length === 1 ? "selecionado" : "selecionados"}`
              : label}
            <ChevronsUpDown aria-hidden className="text-muted-foreground" />
          </PopoverTrigger>
          <PopoverContent
            align="start"
            initialFocus={searchRef}
            aria-label={label}
            className="w-[min(var(--anchor-width),var(--available-width))] p-1.5"
          >
            <Command
              filter={(value, query) =>
                Number(normalizeSearch(value).includes(normalizeSearch(query)))
              }
            >
              <CommandInput
                ref={searchRef}
                aria-label={`Pesquisar para ${label.toLowerCase()}`}
                placeholder="Pesquisar por nome…"
              />
              <CommandList className="max-h-[min(12rem,34dvh)]">
                <CommandEmpty>Nenhum nome encontrado.</CommandEmpty>
                {options.map((person) => {
                  const selected = ids.includes(person.id);
                  return (
                    <CommandItem
                      key={person.id}
                      value={person.name}
                      className="min-h-9"
                      onSelect={() => {
                        const next = selected
                          ? ids.filter((item) => item !== person.id)
                          : [...ids, person.id];
                        onChange(
                          next,
                          next.includes(primary) ? primary : (next[0] ?? ""),
                        );
                      }}
                    >
                      <span className="flex-1">{person.name}</span>
                      {selected && (
                        <>
                          <Check aria-hidden className="text-sage-deep" />
                          <span className="sr-only">Vinculado</span>
                        </>
                      )}
                    </CommandItem>
                  );
                })}
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover>
        {ids.length > 0 && (
          <ul id={`${id}-selection`} className="flex flex-wrap gap-1.5 text-xs">
            {ids.map((personId) => (
              <li
                key={personId}
                className="rounded-md bg-sand-soft px-2 py-1 text-navy"
              >
                {people[personId].name}
              </li>
            ))}
          </ul>
        )}
      </FormField>
      {ids.length > 0 && (
        <FormField
          id={`${id}-primary`}
          label={primaryLabel}
          error={primaryError}
        >
          <select
            id={`${id}-primary`}
            className={selectClass}
            value={primary}
            aria-invalid={Boolean(primaryError)}
            aria-describedby={primaryError ? `${id}-primary-error` : undefined}
            onChange={(event) => onPrimary(event.target.value)}
          >
            {ids.map((personId) => (
              <option key={personId} value={personId}>
                {people[personId].name}
              </option>
            ))}
          </select>
        </FormField>
      )}
    </>
  );
}

function PatientForm({
  patient,
  onSave,
}: {
  patient?: Patient;
  onSave: (values: PatientFormValues) => void;
}) {
  const {
    register,
    handleSubmit,
    control,
    setValue,
    trigger,
    formState: { errors },
  } = useForm<PatientFormValues>({
    resolver: zodResolver(patientFormSchema),
    defaultValues: {
      fullName: patient?.fullName ?? "",
      birthDate: patient?.birthDate ?? "",
      status: patient?.status ?? "active",
      guardianIds: patient?.guardianIds ?? [],
      primaryGuardianId: patient?.primaryGuardianId ?? "",
      professionalIds: patient?.professionalIds ?? [],
      primaryProfessionalId: patient?.primaryProfessionalId ?? "",
      administrativeNotes: patient?.administrativeNotes ?? "",
    },
  });
  const [
    birthDate,
    guardianIds,
    primaryGuardianId,
    professionalIds,
    primaryProfessionalId,
  ] = useWatch({
    control,
    name: [
      "birthDate",
      "guardianIds",
      "primaryGuardianId",
      "professionalIds",
      "primaryProfessionalId",
    ],
  });
  const validAge =
    birthDate && birthDate <= patientDemoDate && getAge(birthDate) <= 17;
  const validate = { shouldDirty: true, shouldValidate: true };

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSave)}
      className="flex min-h-0 flex-1 flex-col"
    >
      <div className="min-h-0 flex-1 space-y-5 overflow-y-auto overscroll-contain p-4 sm:p-6">
        <FormSection title="Informações do paciente">
          <FormField
            id="patient-name"
            label="Nome completo"
            error={errors.fullName?.message}
          >
            <Input
              id="patient-name"
              autoComplete="off"
              maxLength={100}
              className="h-10"
              placeholder="Nome e sobrenome"
              required
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={
                errors.fullName ? "patient-name-error" : undefined
              }
              {...register("fullName")}
            />
          </FormField>
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
            <FormField
              id="patient-birth"
              label="Data de nascimento"
              error={errors.birthDate?.message}
            >
              <Input
                id="patient-birth"
                type="date"
                max={patientDemoDate}
                className="h-10 min-w-0"
                required
                aria-invalid={Boolean(errors.birthDate)}
                aria-describedby={
                  errors.birthDate ? "patient-birth-error" : undefined
                }
                {...register("birthDate")}
              />
            </FormField>
            <div className="grid gap-2">
              <label
                htmlFor="patient-age"
                className="text-sm leading-none font-medium"
              >
                Idade calculada
              </label>
              <output
                id="patient-age"
                htmlFor="patient-birth"
                className="flex h-10 items-center rounded-md bg-offwhite px-3 font-semibold text-navy"
              >
                {validAge ? ageLabel(birthDate) : "—"}
              </output>
            </div>
          </div>
          <FormField
            id="patient-status"
            label={patient ? "Status" : "Status inicial"}
          >
            <select
              id="patient-status"
              className={selectClass}
              {...register("status")}
            >
              <option value="active">Ativo</option>
              <option value="inactive">Inativo</option>
            </select>
          </FormField>
        </FormSection>
        <FormSection title="Pais e responsáveis">
          <LinkedPeople
            people={guardians}
            ids={guardianIds}
            primary={primaryGuardianId}
            label="Selecionar responsáveis"
            primaryLabel="Responsável principal"
            error={errors.guardianIds?.message}
            primaryError={errors.primaryGuardianId?.message}
            onChange={(ids, primary) => {
              setValue("guardianIds", ids, { shouldDirty: true });
              setValue("primaryGuardianId", primary, { shouldDirty: true });
              void trigger(["guardianIds", "primaryGuardianId"]);
            }}
            onPrimary={(id) => setValue("primaryGuardianId", id, validate)}
          />
        </FormSection>
        <FormSection title="Fisioterapeutas">
          <LinkedPeople
            people={professionals}
            ids={professionalIds}
            primary={primaryProfessionalId}
            label="Selecionar fisioterapeutas"
            primaryLabel="Fisioterapeuta principal"
            error={errors.professionalIds?.message}
            primaryError={errors.primaryProfessionalId?.message}
            onChange={(ids, primary) => {
              setValue("professionalIds", ids, { shouldDirty: true });
              setValue("primaryProfessionalId", primary, { shouldDirty: true });
              void trigger(["professionalIds", "primaryProfessionalId"]);
            }}
            onPrimary={(id) => setValue("primaryProfessionalId", id, validate)}
          />
        </FormSection>
        <FormSection title="Informações complementares">
          <FormField
            id="patient-notes"
            label="Observações administrativas"
            hint="Opcional · até 500 caracteres."
            error={errors.administrativeNotes?.message}
          >
            <Textarea
              id="patient-notes"
              maxLength={notesLimit}
              rows={3}
              aria-invalid={Boolean(errors.administrativeNotes)}
              aria-describedby={
                errors.administrativeNotes
                  ? "patient-notes-error"
                  : "patient-notes-hint"
              }
              {...register("administrativeNotes")}
            />
          </FormField>
        </FormSection>
      </div>
      <SheetFooter className="shrink-0 flex-row items-center justify-end border-t bg-surface sm:px-6">
        <SheetClose render={<Button type="button" variant="outline" />}>
          Cancelar
        </SheetClose>
        <Button type="submit">
          {patient ? "Salvar alterações" : "Cadastrar paciente"}
        </Button>
      </SheetFooter>
    </form>
  );
}

export function PatientFormSheet({
  open,
  patient,
  onClose,
  onSave,
  finalFocus,
}: {
  open: boolean;
  patient?: Patient;
  onClose: () => void;
  onSave: (values: PatientFormValues) => void;
  finalFocus: () => HTMLElement | null;
}) {
  return (
    <Sheet
      open={open}
      onOpenChange={(value) => {
        if (!value) onClose();
      }}
    >
      <SheetContent className={sheetClass} finalFocus={finalFocus}>
        <SheetHeader className="shrink-0 gap-1 border-b pr-14 sm:px-6 sm:py-5 sm:pr-14">
          <SheetTitle className="text-2xl text-navy">
            {patient ? "Editar cadastro" : "Novo paciente"}
          </SheetTitle>
          <SheetDescription>
            {patient
              ? `${patient.fullName} · ${patient.code}`
              : "Preencha as informações e vincule o paciente aos responsáveis e profissionais."}
          </SheetDescription>
          <p className="mt-1 text-xs font-semibold text-sage-deep">
            Cadastro demonstrativo
          </p>
        </SheetHeader>
        <PatientForm
          key={patient?.id ?? "new"}
          patient={patient}
          onSave={onSave}
        />
      </SheetContent>
    </Sheet>
  );
}
