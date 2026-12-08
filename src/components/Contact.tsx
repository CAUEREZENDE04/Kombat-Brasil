import { contactEmail } from "../data/site";
import { ArrowRight, SectionHead, btnGold, sectionPad, shell } from "./ui";

type Props = { onJoin: () => void };

const channels = [
  {
    label: "E-mail",
    value: contactEmail,
    href: `mailto:${contactEmail}`,
  },
  {
    label: "Instagram",
    value: "@kombat_taekwondo",
    href: "https://www.instagram.com/kombat_taekwondo/",
  },
];

export default function Contact({ onJoin }: Props) {
  return (
    <section id="contato" className={sectionPad}>
      <div className={shell}>
        <SectionHead
          n="08"
          label="Contato"
          title="Fale com a liga"
          lead="Dúvidas sobre regulamento, filiação, arbitragem ou eventos: atendimento pelos canais oficiais da liga."
        />

        <div className="mt-10 grid gap-px border border-line bg-line sm:grid-cols-2">
          {channels.map((channel) => (
            <a
              key={channel.label}
              href={channel.href}
              className="group bg-ink p-6 transition hover:bg-ink-2"
            >
              <p className="text-[9.5px] font-bold uppercase tracking-[0.2em] text-mute">
                {channel.label}
              </p>
              <p className="mt-2 text-[14px] text-cream transition group-hover:text-gold">
                {channel.value}
              </p>
            </a>
          ))}
        </div>

        <div className="relative mt-16 overflow-hidden border border-gold/25 bg-gradient-to-br from-gold/12 via-ink-2 to-ink px-6 py-12 sm:px-12 md:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-gold/10 blur-3xl"
          />
          <div className="relative flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow">
                <span aria-hidden="true" className="h-px w-8 bg-gold" />
                Registro oficial
              </p>
              <h2 className="display-title mt-4 max-w-xl text-[2.1rem] sm:text-[2.9rem] lg:text-[3.4rem]">
                Pronto para entrar no <span className="text-gold">octógono?</span>
              </h2>
              <p className="mt-4 max-w-xl text-[14.5px] leading-relaxed text-cream/70">
                Faça seu Registro Oficial no Kombat Brasil, entre no ranking
                nacional e comece sua jornada rumo às disputas profissionais.
              </p>
            </div>
            <button type="button" onClick={onJoin} className={`${btnGold} shrink-0`}>
              Inscreva-se agora
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
