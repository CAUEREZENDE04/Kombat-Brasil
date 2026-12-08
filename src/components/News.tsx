import { fullDate } from "../data/site";
import { useContent } from "../lib/content";
import { ArrowRight, SectionHead, sectionPad, shell } from "./ui";

export default function News() {
  const { news } = useContent();
  const featured = news.featured;

  return (
    <section id="noticias" className={sectionPad}>
      <div className={shell}>
        <SectionHead
          n="06"
          label="Notícias"
          title="Últimas notícias"
          lead="Bastidores da liga, mudanças de regulamento, seletivas e resultados oficiais."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
          {featured && (
          <article className="group">
            <div className="relative overflow-hidden border border-line">
              <img
                src={featured.image ?? "/images/fight-night.jpg"}
                alt="Arena de luta lotada durante um evento noturno"
                className="aspect-[16/10] w-full object-cover opacity-80 transition duration-700 group-hover:scale-[1.03] group-hover:opacity-100"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
              <span className="absolute left-4 top-4 border border-gold/50 bg-ink/70 px-3 py-1.5 text-[9.5px] font-bold uppercase tracking-[0.18em] text-gold backdrop-blur">
                {featured.tag}
              </span>
            </div>
            <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.22em] text-gold">
              {fullDate(featured.date)}
            </p>
            <h3 className="mt-3 max-w-lg font-display text-2xl leading-tight sm:text-3xl">
              <a href="#noticias" className="transition hover:text-gold">
                {featured.title}
              </a>
            </h3>
            <p className="mt-3 max-w-lg text-[14px] leading-relaxed text-mute">
              {featured.excerpt}
            </p>
          </article>
          )}

          <ul className="flex flex-col">
            {news.items.map((item) => (
              <li key={item.id} className="border-t border-line first:border-t-0">
                <a
                  href="#noticias"
                  className="group flex flex-col gap-2 py-6 transition first:pt-0"
                >
                  <span className="flex items-center gap-3 text-[9.5px] font-bold uppercase tracking-[0.2em] text-mute">
                    <span className="text-gold">{item.tag}</span>
                    <span aria-hidden="true" className="h-3 w-px bg-line" />
                    {fullDate(item.date)}
                  </span>
                  <span className="flex items-start justify-between gap-6">
                    <span className="font-display text-[1.05rem] uppercase leading-snug tracking-tight text-cream transition group-hover:text-gold sm:text-lg">
                      {item.title}
                    </span>
                    <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-mute transition group-hover:translate-x-1 group-hover:text-gold" />
                  </span>
                  <span className="text-[12.5px] text-mute">{item.excerpt}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
