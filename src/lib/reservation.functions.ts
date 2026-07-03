import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const schema = z.object({
  people: z.number().int().min(1).max(30),
  date: z.string().min(1),
  time: z.string().min(1),
  firstName: z.string().trim().min(1).max(80),
  lastName: z.string().trim().min(1).max(80),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().min(6).max(40),
  purpose: z.string().trim().max(60).optional().or(z.literal("")),
  message: z.string().trim().max(1000).optional().or(z.literal("")),
  consent: z.literal(true),
});

// Change this constant to the real restaurant email address.
const RESTAURANT_EMAIL = "REPLACE_WITH_RESTAURANT_EMAIL";

export const submitReservation = createServerFn({ method: "POST" })
  .inputValidator((raw: unknown) => schema.parse(raw))
  .handler(async ({ data }) => {
    const submittedAt = new Date().toISOString();

    const lines = [
      `Nova reserva recebida através do website — Sushe Asian Food`,
      ``,
      `Detalhes da reserva`,
      `- Número de pessoas: ${data.people}`,
      `- Data: ${data.date}`,
      `- Hora: ${data.time}`,
      ``,
      `Cliente`,
      `- Nome próprio: ${data.firstName}`,
      `- Apelido: ${data.lastName}`,
      `- Nome completo: ${data.firstName} ${data.lastName}`,
      `- Email: ${data.email}`,
      `- Telefone: ${data.phone}`,
      `- Finalidade da visita: ${data.purpose || "—"}`,
      `- Mensagem: ${data.message || "—"}`,
      ``,
      `Submetido em: ${submittedAt}`,
    ].join("\n");

    // Log the reservation server-side. Configure a real email provider
    // (Resend / SMTP / Lovable Emails) by replacing this block with a fetch
    // to your provider. Never expose provider secrets to the client.
    console.log(
      "[reservation] to=%s subject=%s\n%s",
      RESTAURANT_EMAIL,
      "Nova reserva recebida através do website — Sushe Asian Food",
      lines,
    );

    // Example (uncomment and set RESEND_API_KEY as a secret to enable):
    // const key = process.env.RESEND_API_KEY;
    // if (key) {
    //   await fetch("https://api.resend.com/emails", {
    //     method: "POST",
    //     headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    //     body: JSON.stringify({
    //       from: "Sushe Asian Food <reservas@yourdomain.com>",
    //       to: [RESTAURANT_EMAIL],
    //       subject: "Nova reserva recebida através do website — Sushe Asian Food",
    //       text: lines,
    //     }),
    //   });
    // }

    return { ok: true, submittedAt };
  });
