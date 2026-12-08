import { useState } from "react";
import { useContent, type ContentEventResult } from "../lib/content";
import { SectionHead, chip, chipState, sectionPad, shell } from "./ui";

export default function Athletes() {
  const { fighters, rankingUpdatedAt, results } = useContent();
  const [filter, setFilter] = useState("Todas");
  const [profile, setProfile] = useState<number | null>(null);

  const filters = [
    "Todas",
    ...Array.from(new Set(fighters.map((f) => f.modality))),
  ];
  const rows = fighters.filter(
    (f) => filter === "Todas" || f.modality === filter,
  );

  const selected = fighters.find((f) => f.id === profile) ?? null;
  const fighterResults = selected
    ? results.filter(
        (r) => r.athleteA === selected.name || r.athleteB === selected.name,
      )
    : [];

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
          lead={`Ranking oficial profissional do Kombat Global, atualizado em ${rankingUpdatedAt}. A tabela lista apenas atletas brasileiros, com a colocação por divisão.`}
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

        <div className="mt-8 w-full overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left">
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
                    key={fighter.id}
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
                      <button
                        type="button"
                        onClick={() => setProfile(fighter.id)}
                        className="text-left text-[14px] font-medium text-cream transition hover:text-gold"
                      >
                        {fighter.name}
                      </button>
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

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/80 px-4">
          <div className="w-full max-w-lg border border-line bg-ink-2 p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[9.5px] font-bold uppercase tracking-[0.2em] text-gold">
                  {selected.modality} · {selected.division}
                </p>
                <h3 className="display-title mt-1 text-2xl text-cream">
                  {selected.name}
                </h3>
                {selected.title && (
                  <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.16em] text-gold">
                    ★ {selected.title}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setProfile(null)}
                className="border border-line px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-cream/70 hover:border-gold hover:text-gold"
              >
                Fechar
              </button>
            </div>

            <div className="mt-5 grid grid-cols-3 gap-3">
              <div className="border border-line p-3 text-center">
                <p className="font-display text-2xl text-gold">{selected.rank}</p>
                <p className="text-[9.5px] uppercase tracking-[0.18em] text-mute">
                  Posição
                </p>
              </div>
              <div className="border border-line p-3 text-center">
                <p className="font-display text-2xl text-cream">
                  {selected.wins}-{selected.losses}
                </p>
                <p className="text-[9.5px] uppercase tracking-[0.18em] text-mute">
                  Cartel
                </p>
              </div>
              <div className="border border-line p-3 text-center">
                <p className="font-display text-2xl text-cream/70">
                  {selected.finishes ?? 0}
                </p>
                <p className="text-[9.5px] uppercase tracking-[0.18em] text-mute">
                  KO/Sub
                </p>
              </div>
            </div>

            <div className="mt-5">
              <p className="text-[9.5px] font-bold uppercase tracking-[0.2em] text-gold">
                Histórico de resultados
              </p>
              {fighterResults.length === 0 ? (
                <p className="mt-2 text-[12.5px] text-mute">
                  Nenhum resultado publicado ainda.
                </p>
              ) : (
                <ul className="mt-2 space-y-2">
                  {fighterResults.map((r: ContentEventResult) => (
                    <li
                      key={r.id}
                      className="border border-line/60 bg-ink p-3 text-[12.5px] text-cream/80"
                    >
                      <span className="text-cream">{r.athleteA}</span>
                      <span className="text-mute"> vs </span>
                      <span className="text-cream">{r.athleteB}</span>
                      {r.winner && (
                        <p className="mt-1 text-[11px] text-gold">
                          Vencedor: {r.winner}
                          {r.method ? ` · ${r.method}` : ""}
                          {r.round ? ` · ${r.round}` : ""}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
