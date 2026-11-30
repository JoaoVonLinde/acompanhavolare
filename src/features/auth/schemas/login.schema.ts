import { z } from "zod";

export const recoverySchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Informe seu e-mail.")
    .pipe(z.email("Informe um e-mail válido.")),
});

export const loginSchema = recoverySchema.extend({
  password: z.string().min(1, "Informe sua senha."),
  remember: z.boolean(),
});

export type LoginValues = z.infer<typeof loginSchema>;
export type RecoveryValues = z.infer<typeof recoverySchema>;
