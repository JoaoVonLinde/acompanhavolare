import { z } from "zod";
import { guardians } from "@/mocks/guardians";
import { patientDemoDate } from "@/mocks/patient-demo";
import { professionals } from "@/mocks/professionals";
import { displayDate, getAge } from "../lib/patient-utils";

const birthDateSchema = z.iso
  .date("Informe uma data de nascimento válida.")
  .refine(
    (date) => date <= patientDemoDate && getAge(date) <= 17,
    `Informe uma data até ${displayDate(patientDemoDate)} e uma idade entre 0 e 17 anos.`,
  );

export const patientStatusSchema = z.enum(["active", "inactive"]);
export const notesLimit = 500;

const fields = z.object({
  fullName: z
    .string()
    .trim()
    .min(1, "Informe o nome completo.")
    .max(100, "Use até 100 caracteres."),
  birthDate: birthDateSchema,
  status: patientStatusSchema,
  guardianIds: z
    .array(z.string())
    .min(1, "Vincule pelo menos um responsável.")
    .refine(
      (ids) =>
        ids.every((id) => Object.hasOwn(guardians, id)) &&
        new Set(ids).size === ids.length,
      "Selecione responsáveis da lista.",
    ),
  primaryGuardianId: z.string(),
  professionalIds: z
    .array(z.string())
    .min(1, "Vincule pelo menos um fisioterapeuta.")
    .refine(
      (ids) =>
        ids.every((id) => Object.hasOwn(professionals, id)) &&
        new Set(ids).size === ids.length,
      "Selecione fisioterapeutas da lista.",
    ),
  primaryProfessionalId: z.string(),
  administrativeNotes: z
    .string()
    .trim()
    .max(notesLimit, `Use até ${notesLimit} caracteres.`)
    .optional(),
});

function validatePrimary(
  values: z.infer<typeof fields>,
  context: z.RefinementCtx,
) {
  if (!values.guardianIds.includes(values.primaryGuardianId)) {
    context.addIssue({
      code: "custom",
      path: ["primaryGuardianId"],
      message: "Selecione um dos responsáveis vinculados.",
    });
  }
  if (!values.professionalIds.includes(values.primaryProfessionalId)) {
    context.addIssue({
      code: "custom",
      path: ["primaryProfessionalId"],
      message: "Selecione um dos fisioterapeutas vinculados.",
    });
  }
}

export const patientFormSchema = fields.superRefine(validatePrimary);
export type PatientFormValues = z.infer<typeof patientFormSchema>;

const storedPatient = fields
  .extend({
    id: z.string().regex(/^[a-z0-9-]+$/),
    code: z.string().regex(/^VOL-\d{4,}$/),
    lastSessionDate: z.iso.date().optional(),
    createdAt: z.iso.date(),
    updatedAt: z.iso.date(),
  })
  .superRefine(validatePrimary);

export const storedPatientsSchema = z
  .array(storedPatient)
  .refine(
    (patients) =>
      new Set(patients.map(({ id }) => id)).size === patients.length &&
      new Set(patients.map(({ code }) => code)).size === patients.length,
  );
