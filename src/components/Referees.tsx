import { refereeBenefits } from "../data/site";
import { ArrowRight, CheckList, btnGhost, sectionPad, shell } from "./ui";

export default function Referees() {
  return (
    <section id="arbitros" className={sectionPad}>
      <div className={`${shell} grid items-center gap-10 lg:grid-cols-2 lg:gap-16`}>
        <div className="relative">
          <img
            src="/images/arbitros.jpg"
            alt="Árbitro oficial em posição no centro da área de luta"
            className="aspect-[4/3] w-full border border-line object-cover"
            loading="lazy"
          />
          <div className="absolute -bottom-px left-0 h-1 w-24 bg-gold" />
        </div>

        <div>
          <p className="eyebrow">
            <span aria-hidden="true" className="h-px w-8 bg-gold" />
            Clube de árbitros
          </p>
          <h2 className="display-title mt-5 text-[2rem] sm:text-[2.6rem] lg:text-[3rem]">
            Padrão técnico oficial
          </h2>
          <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-mute">
            Capacitação rigorosa, certificação de oficial e convocação para os
            principais eventos nacionais. A arbitragem imparcial conduz cada luta
            com isenção e autoridade, do primeiro round ao resultado final.
          </p>

          <CheckList items={refereeBenefits} className="mt-7 space-y-3" />

          <a href="#contato" className={`${btnGhost} mt-8`}>
            Quero ser árbitro oficial
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
