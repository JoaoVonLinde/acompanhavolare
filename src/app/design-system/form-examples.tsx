"use client";

import { useId, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ptBR } from "react-day-picker/locale";
import { toast } from "sonner";
import { FormField } from "@/components/shared/primitives";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Switch } from "@/components/ui/switch";
import { Calendar } from "@/components/ui/calendar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const schema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Informe um título com pelo menos 3 caracteres."),
  category: z.string().min(1, "Selecione uma categoria."),
  note: z.string().max(160, "Use até 160 caracteres."),
});

type Values = z.infer<typeof schema>;
const categories = [
  { value: "sessao", label: "Sessão" },
  { value: "orientacao", label: "Orientação" },
];
const exampleDate = new Date(2026, 10, 18);

export function FormExamples() {
  const id = useId();
  const [date, setDate] = useState<Date>();
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { title: "", category: "", note: "" },
  });

  return (
    <div className="grid items-start gap-4 xl:grid-cols-[minmax(0,1fr)_19rem]">
      <form
        noValidate
        onSubmit={handleSubmit(() =>
          toast.success("Exemplo validado", {
            description: "Preenchimento de demonstração concluído.",
          }),
        )}
        className="grid gap-5 rounded-xl border bg-surface p-4 sm:p-6"
      >
        <p className="text-sm text-muted-foreground">
          Use somente informações fictícias.
        </p>
        <FormField
          id={`${id}-title`}
          label="Título do registro"
          hint="Exemplo fictício: Sessão A"
          error={errors.title?.message}
        >
          <Input
            id={`${id}-title`}
            placeholder="Sessão A"
            aria-invalid={!!errors.title}
            aria-describedby={
              errors.title
                ? `${id}-title-hint ${id}-title-error`
                : `${id}-title-hint`
            }
            {...register("title")}
          />
        </FormField>
        <FormField
          id={`${id}-category`}
          label="Categoria"
          error={errors.category?.message}
        >
          <Controller
            name="category"
            control={control}
            render={({ field }) => (
              <Select
                items={categories}
                value={field.value || null}
                onValueChange={(value) => field.onChange(value ?? "")}
              >
                <SelectTrigger
                  ref={field.ref}
                  onBlur={field.onBlur}
                  id={`${id}-category`}
                  className="w-full"
                  aria-invalid={!!errors.category}
                  aria-describedby={
                    errors.category ? `${id}-category-error` : undefined
                  }
                >
                  <SelectValue placeholder="Selecione uma categoria" />
                </SelectTrigger>
                <SelectContent alignItemWithTrigger={false}>
                  {categories.map(({ value, label }) => (
                    <SelectItem key={value} value={value}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
        </FormField>
        <FormField
          id={`${id}-note`}
          label="Nota opcional"
          error={errors.note?.message}
        >
          <Textarea
            id={`${id}-note`}
            placeholder="Escreva uma nota de exemplo"
            aria-invalid={!!errors.note}
            aria-describedby={errors.note ? `${id}-note-error` : undefined}
            {...register("note")}
          />
        </FormField>
        <FormField id={`${id}-code`} label="Código do exemplo">
          <Input id={`${id}-code`} value="DEMO-01" disabled readOnly />
        </FormField>
        <div>
          <Button type="submit">Validar exemplo</Button>
        </div>
      </form>
      <div className="grid min-w-0 gap-5 rounded-xl border bg-surface p-4">
        <fieldset className="grid gap-2">
          <legend className="mb-2 text-sm font-semibold">
            Formato da sessão
          </legend>
          <RadioGroup
            aria-label="Formato da sessão"
            defaultValue="presencial"
            className="gap-2"
          >
            <Label className="min-h-10 w-fit gap-3">
              <RadioGroupItem value="presencial" /> Presencial
            </Label>
            <Label className="min-h-10 w-fit gap-3">
              <RadioGroupItem value="remoto" /> Remota
            </Label>
          </RadioGroup>
        </fieldset>
        <Label className="min-h-10 w-fit gap-3">
          <Checkbox /> Incluir orientação de exemplo
        </Label>
        <Label className="min-h-10 w-fit gap-3">
          <Switch /> Ativar lembrete de exemplo
        </Label>
        <div className="border-t pt-4">
          <p className="mb-2 text-sm font-semibold">Data da sessão</p>
          <Calendar
            mode="single"
            locale={ptBR}
            defaultMonth={exampleDate}
            today={exampleDate}
            selected={date}
            onSelect={setDate}
            className="max-w-full p-0 [--cell-size:--spacing(8)] compact:[--cell-size:--spacing(9)]"
          />
          <p aria-live="polite" className="mt-3 text-xs text-muted-foreground">
            {date
              ? date.toLocaleDateString("pt-BR", { dateStyle: "long" })
              : "Selecione uma data."}
          </p>
        </div>
      </div>
    </div>
  );
}
