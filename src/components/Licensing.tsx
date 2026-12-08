import { licensingBenefits } from "../data/site";
import { useContent } from "../lib/content";
import {
  ArrowRight,
  CheckList,
  SectionHead,
  btnGold,
  sectionPad,
  shell,
} from "./ui";

type Props = { onJoin: () => void };

export default function Licensing({ onJoin }: Props) {
  const { plans } = useContent();

  return (
    <section
      id="licenciamento"
      className={`${sectionPad} border-y border-line bg-ink-2`}
    >
      <div className={shell}>
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <SectionHead
              n="07"
              label="Filiação"
              title="Licenciamento oficial Kombat Brasil e Global"
              lead="Para praticantes que buscam entrada no ranking nacional e futuras disputas profissionais, o Registro Oficial no Kombat Global garante:"
            />

            <CheckList
              items={licensingBenefits}
              className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2"
            />
          </div>

          <div className="border border-line bg-ink p-6 sm:p-8">
            <h3 className="display-title text-xl">Valores do licenciamento</h3>

            <div className="mt-6 space-y-3">
              {plans.map((plan) => (
                <div
                  key={plan.id}
                  className={`flex items-end justify-between gap-4 border p-4 ${
                    plan.highlight
                      ? "border-gold/60 bg-gold/[0.06]"
                      : "border-line"
                  }`}
                >
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-mute">
                      {plan.name}
                    </p>
                    <p className="mt-1 text-[11px] text-cream/60">{plan.detail}</p>
                  </div>
                  <p className="font-display text-2xl text-gold">{plan.price}</p>
                </div>
              ))}
            </div>

            <button type="button" onClick={onJoin} className={`${btnGold} mt-6 w-full`}>
              Faça seu registro oficial
              <ArrowRight className="h-3.5 w-3.5" />
            </button>

            <p className="mt-4 text-[10.5px] leading-relaxed text-mute">
              Pagamento único por temporada. Atletas com registro ativo disputam
              seletivas e eventos amadores sem taxa adicional.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
