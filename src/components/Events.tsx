import { dayMonth, weekday } from "../data/site";
import { useContent } from "../lib/content";
import { ArrowRight, SectionHead, sectionPad, shell } from "./ui";

export default function Events() {
  const { events } = useContent();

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
            return (
              <li key={event.id}>
                <a
                  href="#contato"
                  className="group grid gap-5 border-t border-line px-1 py-7 transition hover:bg-ink-2/70 md:grid-cols-[120px_1fr_auto] md:items-center md:gap-8"
                >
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
                  </div>

                  <span className="flex h-9 w-9 items-center justify-center justify-self-end border border-line text-cream/60 transition group-hover:border-gold group-hover:text-gold">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </a>
              </li>
            );
          })}
          <li className="border-t border-line" />
        </ul>
      </div>
    </section>
  );
}
