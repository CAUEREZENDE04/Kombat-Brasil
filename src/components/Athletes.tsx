import { useState } from "react";
import { RANKING_UPDATED_AT, rankedFighters } from "../data/site";
import { SectionHead, chip, chipState, sectionPad, shell } from "./ui";

const filters = [
  "Todas",
  ...Array.from(new Set(rankedFighters.map((f) => f.modality))),
];

export default function Athletes() {
  const [filter, setFilter] = useState("Todas");

  const rows = rankedFighters.filter(
    (f) => filter === "Todas" || f.modality === filter,
  );

  return (
    <section
      id="atletas"
      className={`${sectionPad} border-y border-line bg-ink-2`}
    >
      <div className={shell}>
        <SectionHead
          n="05"
          label="Atletas"
          title="Ranking oficial"
          lead={`Ranking oficial profissional do Kombat Global, atualizado em ${RANKING_UPDATED_AT} (até o KOMBAT 024). A tabela lista apenas atletas brasileiros, com a colocação por divisão.`}
        />

        <div className="mt-10 flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={`${chip} ${chipState(filter === f)} px-4 py-2 text-[10.5px]`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="mt-8 overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left">
            <caption className="sr-only">
              Ranking oficial do Kombat Global — atletas brasileiros por divisão
            </caption>
            <thead>
              <tr className="border-y border-line text-[9.5px] uppercase tracking-[0.2em] text-mute">
                <th scope="col" className="w-14 py-3 pr-4 font-bold">Pos.</th>
                <th scope="col" className="py-3 pr-4 font-bold">Atleta</th>
                <th scope="col" className="py-3 pr-4 font-bold">Modalidade</th>
                <th scope="col" className="py-3 pr-4 font-bold">Divisão</th>
                <th scope="col" className="w-20 py-3 pr-4 font-bold">Cartel</th>
                <th scope="col" className="w-20 py-3 text-right font-bold">KO/Sub</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((fighter) => {
                const top = fighter.rank <= 3;
                return (
                  <tr
                    key={`${fighter.name}-${fighter.division}`}
                    className="border-b border-line/70 transition hover:bg-ink-3/60"
                  >
                    <td className="py-4 pr-4">
                      <span
                        className={`font-display text-xl ${
                          top ? "text-gold" : "text-cream/35"
                        }`}
                      >
                        {String(fighter.rank).padStart(2, "0")}
                      </span>
                    </td>
                    <td className="py-4 pr-4">
                      <span className="text-[14px] font-medium text-cream">
                        {fighter.name}
                      </span>
                      {fighter.title && (
                        <span className="ml-2 whitespace-nowrap text-[9px] font-bold uppercase tracking-[0.16em] text-gold">
                          ★ {fighter.title}
                        </span>
                      )}
                    </td>
                    <td className="py-4 pr-4 text-[12.5px] text-cream/70">
                      {fighter.modality}
                    </td>
                    <td className="py-4 pr-4 text-[12.5px] text-mute">
                      {fighter.division}
                    </td>
                    <td className="py-4 pr-4 font-display text-base text-gold/90">
                      {fighter.wins}-{fighter.losses}
                    </td>
                    <td className="py-4 text-right font-display text-base text-cream/60">
                      {fighter.finishes ?? 0}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <p className="mt-5 text-[10.5px] uppercase tracking-[0.16em] text-mute">
          {rows.length} atletas brasileiros · Ranking oficial Kombat Global
        </p>
      </div>
    </section>
  );
}
