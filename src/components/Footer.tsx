import { modalities, navItems } from "../data/site";
import { Logo, shell } from "./ui";

type Link = { label: string; href: string };

const navigation = navItems.filter((item) =>
  ["Início", "Eventos", "Notícias", "Filiação"].includes(item.label),
);

const modalityLinks: Link[] = modalities.map((m) => ({
  label: m.name,
  href: "#modalidades",
}));

const institutional: Link[] = [
  { label: "Clube de Árbitros", href: "#arbitros" },
  { label: "Regras", href: "#regras" },
  { label: "Atletas", href: "#atletas" },
  { label: "Contato", href: "#contato" },
];

const social: Link[] = [
  { label: "Instagram", href: "https://www.instagram.com/kombat_taekwondo/" },
  { label: "YouTube", href: "https://www.youtube.com/@KombatChampionships" },
  { label: "Facebook", href: "https://facebook.com/kombattaekwondo" },
];

function LinkColumn({
  title,
  links,
  inline = false,
  className = "",
}: {
  title: string;
  links: Link[];
  inline?: boolean;
  className?: string;
}) {
  return (
    <div className={className}>
      <h2 className="text-[10px] font-bold uppercase tracking-[0.22em] text-gold">
        {title}
      </h2>
      <ul className={inline ? "mt-4 flex flex-wrap gap-4" : "mt-4 space-y-2.5"}>
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              className="text-[13px] text-cream/65 transition hover:text-gold"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-line bg-ink-2">
      <div className={`${shell} py-14`}>
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs text-[13px] leading-relaxed text-mute">
              A liga profissional de esportes de combate do Brasil. Quatro
              modalidades, ranking nacional e licenciamento oficial.
            </p>
          </div>

          <LinkColumn title="Navegação" links={navigation} />
          <LinkColumn title="Modalidades" links={modalityLinks} />

          <div>
            <LinkColumn title="Institucional" links={institutional} />
            <LinkColumn title="Social" links={social} inline className="mt-7" />
          </div>
        </div>
      </div>

      <div className="border-t border-line">
        <div
          className={`${shell} flex flex-col gap-3 py-5 text-[10px] uppercase tracking-[0.16em] text-mute sm:flex-row sm:items-center sm:justify-between`}
        >
          <p>© 2026 Kombat Brasil · Todos os direitos reservados</p>
          <div className="flex items-center gap-5">
            <a href="#" className="transition hover:text-gold">
              Privacidade
            </a>
            <a href="#" className="transition hover:text-gold">
              Termos
            </a>
            <a href="/admin" className="transition hover:text-gold">
              Área do administrador
            </a>
            <span className="border border-line px-2 py-0.5 text-gold">BR</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
