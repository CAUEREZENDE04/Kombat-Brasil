import { stats } from "../data/site";
import { ArrowRight, btnGhost, btnGold, shell } from "./ui";

type Props = { onJoin: () => void };

export default function Hero({ onJoin }: Props) {
  return (
    <section id="inicio" className="relative isolate overflow-hidden">
      <img
        src="/images/hero.jpg"
        alt="Dois lutadores frente a frente dentro do octógono"
        className="absolute inset-0 h-full w-full object-cover object-[60%_center]"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/25" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-ink/70" />

      <div
        className={`${shell} relative flex min-h-[100svh] flex-col justify-end pb-12 pt-32 sm:pb-16`}
      >
        <p className="eyebrow">
          <span aria-hidden="true" className="h-px w-8 bg-gold" />
          Portal oficial · Brasil
        </p>

        <h1 className="display-title mt-6 max-w-[18ch] text-[2.6rem] leading-[0.9] sm:text-[4rem] lg:text-[5.4rem]">
          A nova era do combate profissional no{" "}
          <span className="text-gold">Brasil</span>
        </h1>

        <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-cream/70 sm:text-base">
          Quatro modalidades, ranking nacional e licenciamento oficial. O futuro
          do esporte de combate começa aqui.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <button type="button" onClick={onJoin} className={btnGold}>
            Seja um atleta
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
          <a href="#modalidades" className={btnGhost}>
            Ver modalidades
          </a>
        </div>

        <div className="mt-12 grid max-w-2xl grid-cols-3 gap-4 border-t border-line/80 pt-7 sm:mt-16">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="font-display text-4xl leading-none text-gold sm:text-5xl">
                {s.value}
              </p>
              <p className="mt-2 text-[9.5px] font-bold uppercase leading-relaxed tracking-[0.2em] text-mute">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
