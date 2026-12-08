import { useState } from "react";
import { modalities } from "../data/site";
import { SectionHead, chip, chipState, sectionPad, shell } from "./ui";

export default function Rules() {
  const [active, setActive] = useState(modalities[0].id);
  const current = modalities.find((m) => m.id === active) ?? modalities[0];

  const rows = [
    { label: "Duração", value: current.rules.rounds },
    { label: "Área de luta", value: current.rules.area },
    { label: "Equipamento", value: current.rules.equipment },
    { label: "Proibido", value: current.rules.prohibited },
    { label: "Decisão", value: current.rules.decision },
  ];

  return (
    <section
      id="regras"
      className={`${sectionPad} border-y border-line bg-ink-2`}
    >
      <div className={shell}>
        <SectionHead
          n="03"
          label="Regras"
          title="Como cada luta é decidida"
          lead="Regulamento oficial da temporada 2027, revisado pelo Clube de Árbitros. Selecione a modalidade para ver as regras aplicadas em cada combate."
        />

        <div className="mt-10 flex flex-wrap gap-2" role="tablist" aria-label="Modalidades">
          {modalities.map((m) => {
            const isActive = m.id === current.id;
            return (
              <button
                key={m.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(m.id)}
                className={`${chip} ${chipState(isActive)} px-4 py-2.5 text-[11px]`}
              >
                {m.name}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid gap-10 border-t border-line pt-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-gold">
              Disciplina {current.n}
            </span>
            <h3 className="display-title mt-3 text-4xl sm:text-5xl">
              {current.name}
            </h3>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-mute">
              {current.rules.note}
            </p>
            <p className="mt-6 inline-flex border border-gold/30 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-gold">
              {current.tag}
            </p>
          </div>

          <dl className="divide-y divide-line border-y border-line">
            {rows.map((row) => (
              <div
                key={row.label}
                className="grid gap-1 py-4 sm:grid-cols-[140px_1fr] sm:gap-6"
              >
                <dt className="text-[10px] font-bold uppercase tracking-[0.2em] text-mute">
                  {row.label}
                </dt>
                <dd className="text-[14px] leading-relaxed text-cream/90">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
