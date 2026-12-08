import { useState } from "react";
import { navItems } from "../data/site";
import { useBodyLock } from "../lib/useBodyLock";
import { ArrowRight, Close, Logo, Menu, btnGold, shell } from "./ui";

type Props = { onJoin: () => void };

export default function Header({ onJoin }: Props) {
  const [open, setOpen] = useState(false);

  useBodyLock(open);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 border-b border-line/70 bg-ink/85 backdrop-blur-md">
        <div className={`${shell} flex h-[72px] items-center justify-between gap-6`}>
          <a href="#inicio" aria-label="Kombat Brasil — início" className="shrink-0">
            <Logo />
          </a>

          <nav className="hidden items-center gap-5 lg:flex" aria-label="Principal">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[11px] font-medium uppercase tracking-[0.14em] text-cream/70 transition hover:text-gold"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-3">
            <button
              type="button"
              onClick={onJoin}
              className={`${btnGold} hidden sm:inline-flex`}
            >
              Seja um atleta
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="inline-flex h-10 w-10 items-center justify-center border border-line text-cream lg:hidden"
              aria-label="Abrir menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-50 flex flex-col bg-ink">
          <div className={`${shell} flex h-[72px] shrink-0 items-center justify-between`}>
            <Logo />
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex h-10 w-10 items-center justify-center border border-line text-cream"
              aria-label="Fechar menu"
            >
              <Close className="h-5 w-5" />
            </button>
          </div>

          <nav
            className={`${shell} flex flex-1 flex-col justify-center gap-1 overflow-y-auto py-6`}
            aria-label="Menu"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="group flex items-baseline gap-4 border-b border-line/60 py-3"
              >
                <span className="w-6 text-[10px] font-bold tracking-[0.2em] text-gold/70">
                  {item.n}
                </span>
                <span className="display-title text-3xl text-cream transition group-hover:text-gold sm:text-4xl">
                  {item.label}
                </span>
              </a>
            ))}
          </nav>

          <div className={`${shell} shrink-0 pb-8`}>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onJoin();
              }}
              className={`${btnGold} w-full`}
            >
              Seja um atleta
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
