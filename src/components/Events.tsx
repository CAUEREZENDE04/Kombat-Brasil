import { useState } from "react";
import { dayMonth, weekday } from "../data/site";
import { useContent, type ContentEventResult } from "../lib/content";
import { ArrowRight, SectionHead, sectionPad, shell } from "./ui";

type SignupState = {
  eventId: number;
  name: string;
  email: string;
  phone: string;
  status: string;
  error: string;
  busy: boolean;
  done: boolean;
};

export default function Events() {
  const { events, results } = useContent();
  const [signup, setSignup] = useState<SignupState | null>(null);

  const openSignup = (eventId: number) => {
    setSignup({
      eventId,
      name: "",
      email: "",
      phone: "",
      status: "",
      error: "",
      busy: false,
      done: false,
    });
  };

  const closeSignup = () => setSignup(null);

  const submitSignup = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!signup) return;
    setSignup({ ...signup, busy: true, error: "", status: "" });
    try {
      const response = await fetch(`/api/events/${signup.eventId}/signup`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: signup.name,
          email: signup.email,
          phone: signup.phone,
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setSignup((prev) =>
          prev ? { ...prev, busy: false, error: data.error || "Não foi possível inscrever." } : prev,
        );
        return;
      }
      setSignup((prev) =>
        prev ? { ...prev, busy: false, done: true, status: "Inscrição enviada com sucesso." } : prev,
      );
    } catch {
      setSignup((prev) =>
        prev ? { ...prev, busy: false, error: "Falha de rede. Tente novamente." } : prev,
      );
    }
  };

  return (
    <section id="eventos" className={sectionPad}>
      <div className={shell}>
        <SectionHead
          n="04"
          label="Eventos"
          title="Próximos eventos"
          lead="Etapas oficiais do circuito nacional divulgadas pela liga, com seletivas para o ranking profissional."
          action={
            <a
              href="#contato"
              className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-gold hover:text-gold-2"
            >
              Ver calendário completo
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          }
        />

        <ul className="mt-10">
          {events.map((event) => {
            const [day, month] = dayMonth(event.date).split(" ");
            const eventResults = results.filter((r) => r.eventId === event.id);
            return (
              <li key={event.id}>
                <div className="group grid gap-5 border-t border-line px-1 py-7 transition hover:bg-ink-2/70 md:grid-cols-[120px_1fr_auto] md:items-center md:gap-8">
                  <div className="flex items-baseline gap-3 md:block">
                    <span className="font-display text-4xl leading-none text-gold">
                      {day}
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-gold/80 md:mt-1 md:block">
                      {month}
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.16em] text-mute md:mt-1 md:block">
                      {weekday(event.date)}
                    </span>
                  </div>

                  <div>
                    <h3 className="display-title text-[1.4rem] leading-tight transition group-hover:text-gold sm:text-2xl">
                      {event.name}
                    </h3>
                    <p className="mt-2 text-[12.5px] text-mute">
                      {event.city}, {event.uf} · {event.venue ?? "Local a definir"}
                    </p>
                    {typeof event.signups === "number" && event.signups > 0 && (
                      <p className="mt-1 text-[11px] text-gold/80">
                        {event.signups} inscrito{event.signups === 1 ? "" : "s"}
                      </p>
                    )}
                    {eventResults.length > 0 && (
                      <div className="mt-4 border border-line/60 bg-ink-2/60 p-3">
                        <p className="text-[9.5px] font-bold uppercase tracking-[0.2em] text-gold">
                          Resultados
                        </p>
                        <ul className="mt-2 space-y-1.5">
                          {eventResults.map((r: ContentEventResult) => (
                            <li key={r.id} className="text-[12px] text-cream/80">
                              <span className="text-cream">{r.athleteA}</span>
                              <span className="text-mute"> vs </span>
                              <span className="text-cream">{r.athleteB}</span>
                              {r.winner && (
                                <span className="ml-2 text-gold">
                                  — vencedor: {r.winner}
                                  {r.method ? ` (${r.method})` : ""}
                                  {r.round ? ` · ${r.round}` : ""}
                                </span>
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => openSignup(event.id)}
                    className="flex h-9 w-9 items-center justify-center justify-self-end border border-line text-cream/60 transition hover:border-gold hover:text-gold"
                    aria-label={`Inscrever-se em ${event.name}`}
                  >
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </li>
            );
          })}
          <li className="border-t border-line" />
        </ul>
      </div>

      {signup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/80 px-4">
          <div className="w-full max-w-md border border-line bg-ink-2 p-6">
            <h3 className="display-title text-xl text-cream">Inscrição no evento</h3>
            {signup.done ? (
              <>
                <p className="mt-4 text-[13px] text-cream/80">{signup.status}</p>
                <button type="button" onClick={closeSignup} className="mt-6 w-full border border-line px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-cream/70 hover:border-gold hover:text-gold">
                  Fechar
                </button>
              </>
            ) : (
              <form onSubmit={submitSignup} className="mt-4 space-y-3">
                <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-mute">
                  Nome
                  <input
                    className="mt-1 w-full border border-line bg-ink px-3 py-2.5 text-[13.5px] text-cream outline-none focus:border-gold"
                    value={signup.name}
                    onChange={(e) => setSignup({ ...signup, name: e.target.value })}
                    required
                  />
                </label>
                <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-mute">
                  E-mail
                  <input
                    type="email"
                    className="mt-1 w-full border border-line bg-ink px-3 py-2.5 text-[13.5px] text-cream outline-none focus:border-gold"
                    value={signup.email}
                    onChange={(e) => setSignup({ ...signup, email: e.target.value })}
                    required
                  />
                </label>
                <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-mute">
                  Telefone (opcional)
                  <input
                    className="mt-1 w-full border border-line bg-ink px-3 py-2.5 text-[13.5px] text-cream outline-none focus:border-gold"
                    value={signup.phone}
                    onChange={(e) => setSignup({ ...signup, phone: e.target.value })}
                  />
                </label>
                {signup.error && (
                  <p className="border border-gold/40 bg-gold/[0.08] px-3 py-2 text-[12px] text-gold">
                    {signup.error}
                  </p>
                )}
                <div className="flex gap-3 pt-2">
                  <button type="submit" disabled={signup.busy} className="flex-1 bg-gold px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-ink hover:bg-gold-2 disabled:opacity-60">
                    {signup.busy ? "Enviando…" : "Inscrever-se"}
                  </button>
                  <button type="button" onClick={closeSignup} className="border border-line px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-cream/70 hover:border-gold hover:text-gold">
                    Cancelar
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
