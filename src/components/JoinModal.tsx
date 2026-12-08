import { useEffect, useState } from "react";
import { contactEmail, modalities } from "../data/site";
import { useBodyLock } from "../lib/useBodyLock";
import { ArrowRight, Close, btnGold } from "./ui";

type Props = { open: boolean; onClose: () => void };

const emptyForm = {
  nome: "",
  email: "",
  modality: modalities[0].name,
  club: "",
  city: "",
};

export default function JoinModal({ open, onClose }: Props) {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  useBodyLock(open);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) {
      setForm(emptyForm);
      setError("");
      setSent(false);
    }
  }, [open]);

  if (!open) return null;

  const update = (field: keyof typeof emptyForm, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.nome.trim() || !form.email.trim() || !form.club.trim()) {
      setError("Preencha nome, e-mail e clube para continuar.");
      return;
    }
    setError("");
    setSent(true);

    const body = [
      `Nome: ${form.nome}`,
      `E-mail: ${form.email}`,
      `Modalidade: ${form.modality}`,
      `Clube: ${form.club}`,
      `Cidade/UF: ${form.city}`,
      "",
      "Solicito meu registro oficial na Kombat Brasil.",
    ].join("\n");

    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(
      "Registro oficial — Kombat Brasil",
    )}&body=${encodeURIComponent(body)}`;
  };

  const field =
    "w-full border border-line bg-ink px-3 py-2.5 text-[13.5px] text-cream outline-none transition placeholder:text-mute/60 focus:border-gold";
  const label =
    "mb-1.5 block text-[9.5px] font-bold uppercase tracking-[0.2em] text-mute";

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center">
      <button
        type="button"
        aria-label="Fechar"
        onClick={onClose}
        className="absolute inset-0 bg-ink/80 backdrop-blur-sm"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="join-title"
        className="relative max-h-[92svh] w-full overflow-y-auto border border-line bg-ink-2 p-6 sm:max-w-lg sm:p-8"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center border border-line text-cream/70 transition hover:border-gold hover:text-gold"
          aria-label="Fechar formulário"
        >
          <Close className="h-4 w-4" />
        </button>

        <p className="eyebrow">
          <span aria-hidden="true" className="h-px w-6 bg-gold" />
          Registro oficial
        </p>
        <h2 id="join-title" className="display-title mt-3 text-2xl sm:text-3xl">
          Seja um atleta
        </h2>

        {sent ? (
          <div className="mt-6">
            <p className="text-[14px] leading-relaxed text-cream/80">
              Sua pré-inscrição está preenchida. Abrimos seu aplicativo de e-mail
              com os dados de <strong className="text-gold">{form.nome}</strong>{" "}
              para enviar à liga.
            </p>
            <p className="mt-3 text-[12.5px] leading-relaxed text-mute">
              Se o e-mail não abrir, escreva para{" "}
              <a href={`mailto:${contactEmail}`} className="text-gold">
                {contactEmail}
              </a>
              . O registro é confirmado após a validação do clube e o pagamento da
              licença.
            </p>
            <button type="button" onClick={onClose} className={`${btnGold} mt-6 w-full`}>
              Fechar
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
            <div>
              <label className={label} htmlFor="nome">
                Nome completo
              </label>
              <input
                id="nome"
                className={field}
                value={form.nome}
                onChange={(e) => update("nome", e.target.value)}
                placeholder="Seu nome"
                autoComplete="name"
              />
            </div>

            <div>
              <label className={label} htmlFor="email">
                E-mail
              </label>
              <input
                id="email"
                type="email"
                className={field}
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
                placeholder="voce@email.com"
                autoComplete="email"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className={label} htmlFor="modalidade">
                  Modalidade
                </label>
                <select
                  id="modalidade"
                  className={field}
                  value={form.modality}
                  onChange={(e) => update("modality", e.target.value)}
                >
                  {modalities.map((m) => (
                    <option key={m.id} value={m.name}>
                      {m.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className={label} htmlFor="cidade">
                  Cidade / UF
                </label>
                <input
                  id="cidade"
                  className={field}
                  value={form.city}
                  onChange={(e) => update("city", e.target.value)}
                  placeholder="São Paulo / SP"
                  autoComplete="address-level2"
                />
              </div>
            </div>

            <div>
              <label className={label} htmlFor="clube">
                Clube ou academia
              </label>
              <input
                id="clube"
                className={field}
                value={form.club}
                onChange={(e) => update("club", e.target.value)}
                placeholder="Nome do seu clube"
              />
            </div>

            {error && (
              <p className="border border-gold/40 bg-gold/[0.08] px-3 py-2 text-[12px] text-gold">
                {error}
              </p>
            )}

            <button type="submit" className={`${btnGold} w-full`}>
              Enviar pré-inscrição
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
