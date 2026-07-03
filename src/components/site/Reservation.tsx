import { ReservationForm } from "./ReservationForm";

export function Reservation() {
  return (
    <section id="reservas" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(200,164,93,0.08),transparent_60%)]" />
      <div className="relative container-tight grid gap-10 lg:grid-cols-[1fr_1.4fr] items-start">
        <div className="lg:sticky lg:top-28">
          <span className="eyebrow">Reservas</span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl leading-tight">
            Reserve a sua <em className="text-gold not-italic">mesa</em>
          </h2>
          <span className="gold-divider mt-6" />
          <p className="mt-6 text-cream/70">
            Escolha o número de pessoas, a data e o horário pretendido.
            Depois, deixe os seus dados para que o restaurante receba o seu
            pedido de reserva.
          </p>
          <ul className="mt-8 space-y-3 text-sm text-cream/70">
            <li>· Confirmação por email ou telefone.</li>
            <li>· Para grupos grandes, indique-nos na mensagem.</li>
            <li>· Preferências e alergias devem ser sinalizadas na reserva.</li>
          </ul>
        </div>
        <ReservationForm />
      </div>
    </section>
  );
}
