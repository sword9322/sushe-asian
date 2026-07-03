import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Loader2, AlertCircle, Users, CalendarDays, Clock } from "lucide-react";
import { submitReservation } from "@/lib/reservation.functions";

const schema = z.object({
  people: z.coerce.number().int().min(1, "Selecione o número de pessoas").max(30),
  date: z
    .string()
    .min(1, "Selecione uma data")
    .refine((v) => {
      const d = new Date(v + "T00:00:00");
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return d >= today;
    }, "A data não pode ser no passado"),
  time: z.string().min(1, "Selecione uma hora"),
  firstName: z.string().trim().min(1, "Indique o seu nome"),
  lastName: z.string().trim().min(1, "Indique o seu apelido"),
  email: z.string().trim().email("Email inválido"),
  phone: z
    .string()
    .trim()
    .regex(/^[+0-9 ()-]{6,}$/, "Número de telefone inválido"),
  purpose: z.string().optional(),
  message: z.string().max(1000).optional(),
  consent: z.literal(true, {
    errorMap: () => ({ message: "Precisamos do seu consentimento" }),
  }),
});

type FormValues = z.infer<typeof schema>;

const times = [
  "12:00", "12:30", "13:00", "13:30", "14:00", "14:30",
  "19:00", "19:30", "20:00", "20:30", "21:00", "21:30", "22:00", "22:30",
];

const purposes = [
  "Almoço",
  "Jantar",
  "Aniversário",
  "Grupo",
  "Reunião",
  "Ocasião especial",
  "Outro",
];

export function ReservationForm() {
  const today = useMemo(() => new Date().toISOString().slice(0, 10), []);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const send = useServerFn(submitReservation);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { people: 2, purpose: "", message: "" },
  });

  const onSubmit = async (values: FormValues) => {
    try {
      await send({ data: values });
      setStatus("success");
      reset({ people: 2, purpose: "", message: "" } as FormValues);
    } catch (e) {
      console.error(e);
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-gold/40 bg-gold/5 p-8 text-center">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-gold/15 text-gold">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="mt-5 font-display text-2xl text-cream">
          Pedido de reserva enviado
        </h3>
        <p className="mt-3 text-cream/70 max-w-md mx-auto">
          Obrigado. O seu pedido de reserva foi enviado com sucesso. O
          restaurante entrará em contacto caso seja necessário confirmar
          algum detalhe.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-6 inline-flex items-center rounded-full border border-gold/50 px-5 py-2.5 text-sm text-gold hover:bg-gold hover:text-ink transition"
        >
          Fazer nova reserva
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-10 space-y-8"
      noValidate
    >
      {/* Step 1 */}
      <div>
        <StepHeader n={1} title="Detalhes da reserva" />
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          <Field label="Nº de pessoas" icon={Users} error={errors.people?.message}>
            <select
              {...register("people")}
              className="w-full rounded-lg bg-ink-2 border border-white/15 px-3 py-3 text-cream focus:border-gold outline-none"
            >
              {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? "pessoa" : "pessoas"}
                </option>
              ))}
              <option value={15}>15 pessoas</option>
              <option value={20}>20 pessoas</option>
              <option value={25}>25+ pessoas</option>
            </select>
          </Field>
          <Field label="Data" icon={CalendarDays} error={errors.date?.message}>
            <input
              type="date"
              min={today}
              {...register("date")}
              className="w-full rounded-lg bg-ink-2 border border-white/15 px-3 py-3 text-cream focus:border-gold outline-none [color-scheme:dark]"
            />
          </Field>
          <Field label="Hora" icon={Clock} error={errors.time?.message}>
            <select
              {...register("time")}
              defaultValue=""
              className="w-full rounded-lg bg-ink-2 border border-white/15 px-3 py-3 text-cream focus:border-gold outline-none"
            >
              <option value="" disabled>
                Escolha uma hora
              </option>
              {times.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </Field>
        </div>
      </div>

      {/* Step 2 */}
      <div>
        <StepHeader n={2} title="Os seus dados" />
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <Field label="Nome" error={errors.firstName?.message}>
            <input
              type="text"
              autoComplete="given-name"
              {...register("firstName")}
              className="w-full rounded-lg bg-ink-2 border border-white/15 px-3 py-3 text-cream focus:border-gold outline-none"
            />
          </Field>
          <Field label="Apelido" error={errors.lastName?.message}>
            <input
              type="text"
              autoComplete="family-name"
              {...register("lastName")}
              className="w-full rounded-lg bg-ink-2 border border-white/15 px-3 py-3 text-cream focus:border-gold outline-none"
            />
          </Field>
          <Field label="Email" error={errors.email?.message}>
            <input
              type="email"
              autoComplete="email"
              {...register("email")}
              className="w-full rounded-lg bg-ink-2 border border-white/15 px-3 py-3 text-cream focus:border-gold outline-none"
            />
          </Field>
          <Field label="Telefone" error={errors.phone?.message}>
            <input
              type="tel"
              autoComplete="tel"
              placeholder="+351 …"
              {...register("phone")}
              className="w-full rounded-lg bg-ink-2 border border-white/15 px-3 py-3 text-cream focus:border-gold outline-none"
            />
          </Field>
          <Field label="Finalidade da visita (opcional)">
            <select
              {...register("purpose")}
              defaultValue=""
              className="w-full rounded-lg bg-ink-2 border border-white/15 px-3 py-3 text-cream focus:border-gold outline-none"
            >
              <option value="">—</option>
              {purposes.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </Field>
          <Field label="Mensagem (opcional)" className="sm:col-span-2">
            <textarea
              rows={3}
              {...register("message")}
              placeholder="Alguma preferência, alergia ou pedido especial?"
              className="w-full resize-none rounded-lg bg-ink-2 border border-white/15 px-3 py-3 text-cream focus:border-gold outline-none"
            />
          </Field>
        </div>
      </div>

      <label className="flex items-start gap-3 text-sm text-cream/75">
        <input
          type="checkbox"
          {...register("consent")}
          className="mt-1 h-4 w-4 accent-[color:var(--gold)]"
        />
        <span>
          Concordo com o tratamento dos meus dados para o efeito de pedido de
          reserva, de acordo com a política de privacidade.
        </span>
      </label>
      {errors.consent?.message && (
        <p className="-mt-4 text-sm text-destructive flex items-center gap-1">
          <AlertCircle className="h-4 w-4" />
          {errors.consent.message}
        </p>
      )}

      {status === "error" && (
        <div className="rounded-lg border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive-foreground flex items-center gap-2">
          <AlertCircle className="h-4 w-4" />
          Ocorreu um erro ao enviar o pedido. Tente novamente ou ligue-nos.
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-4 text-sm font-medium text-ink hover:bg-gold-soft transition disabled:opacity-70"
      >
        {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
        {isSubmitting ? "A enviar…" : "Enviar Pedido de Reserva"}
      </button>
      <p className="text-center text-xs text-cream/50">
        Este é um pedido de reserva. Confirmaremos por email ou telefone caso
        seja necessário.
      </p>
    </form>
  );
}

function StepHeader({ n, title }: { n: number; title: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="grid h-8 w-8 place-items-center rounded-full bg-gold/15 text-gold text-sm font-medium">
        {n}
      </span>
      <h3 className="font-display text-xl text-cream">{title}</h3>
    </div>
  );
}

function Field({
  label,
  children,
  error,
  icon: Icon,
  className = "",
}: {
  label: string;
  children: React.ReactNode;
  error?: string;
  icon?: React.ComponentType<{ className?: string }>;
  className?: string;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 flex items-center gap-1.5 text-xs uppercase tracking-wider text-cream/60">
        {Icon && <Icon className="h-3.5 w-3.5" />} {label}
      </span>
      {children}
      {error && (
        <span className="mt-1 flex items-center gap-1 text-xs text-destructive">
          <AlertCircle className="h-3 w-3" />
          {error}
        </span>
      )}
    </label>
  );
}
