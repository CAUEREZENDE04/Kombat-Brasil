import { modalities } from "../data/site";
import { ArrowRight, SectionHead, sectionPad, shell } from "./ui";

export default function Modalities() {
  return (
    <section id="modalidades" className={sectionPad}>
      <div className={shell}>
        <SectionHead
          n="02"
          label="Modalidades"
          title="Quatro modalidades do Kombat"
          lead="Cada disciplina tem regulamento próprio, ranking separado e chancela exclusiva da liga. Escolha a sua e veja como a luta é conduzida."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {modalities.map((m) => (
            <a
              key={m.id}
              href="#regras"
              className="group relative flex aspect-[3/4] flex-col justify-end overflow-hidden border border-line bg-ink-2 p-5 transition hover:border-gold/60"
            >
              <img
                src={m.image}
                alt={`Atleta de ${m.name} em ação`}
                className="absolute inset-0 h-full w-full object-cover opacity-55 transition duration-700 group-hover:scale-[1.04] group-hover:opacity-75"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-transparent" />

              <div className="relative">
                <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-gold">
                  Disciplina {m.n}
                </span>
                <h3 className="display-title mt-2 text-[1.55rem] leading-none">
                  {m.name}
                </h3>
                <p className="mt-3 text-[13px] leading-relaxed text-cream/65">
                  {m.short}
                </p>
                <span className="mt-4 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-gold">
                  Saiba mais
                  <ArrowRight className="h-3 w-3 transition group-hover:translate-x-1" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
