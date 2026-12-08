import { useCallback, useEffect, useState } from "react";
import { ArrowRight, Logo, btnGhost, btnGold } from "../components/ui";

type Fields = Record<string, string | number | boolean>;

type Field = {
  name: string;
  label: string;
  type: "text" | "number" | "date" | "checkbox";
  wide?: boolean;
};

type Tab = {
  key: "fighters" | "events" | "news" | "plans" | "results" | "signups";
  label: string;
  hint: string;
  fields: Field[];
  blank: Fields;
};

const TABS: Tab[] = [
  {
    key: "fighters",
    label: "Ranking",
    hint: "Atletas do ranking oficial, com posição, cartel e finalizações.",
    fields: [
      { name: "name", label: "Atleta", type: "text", wide: true },
      { name: "modality", label: "Modalidade", type: "text" },
      { name: "division", label: "Divisão", type: "text" },
      { name: "rank", label: "Posição", type: "number" },
      { name: "wins", label: "Vitórias", type: "number" },
      { name: "losses", label: "Derrotas", type: "number" },
      { name: "finishes", label: "KO/Sub", type: "number" },
      { name: "title", label: "Título (opcional)", type: "text", wide: true },
    ],
    blank: {
      name: "",
      modality: "Taekwondo",
      division: "",
      rank: 1,
      wins: 0,
      losses: 0,
      finishes: 0,
      title: "",
    },
  },
  {
    key: "events",
    label: "Eventos",
    hint: "Etapas do calendário. Deixe o local vazio para exibir “Local a definir”.",
    fields: [
      { name: "name", label: "Nome do evento", type: "text", wide: true },
      { name: "city", label: "Cidade", type: "text" },
      { name: "uf", label: "UF", type: "text" },
      { name: "date", label: "Data", type: "date" },
      { name: "venue", label: "Local (opcional)", type: "text", wide: true },
    ],
    blank: { name: "", city: "", uf: "", date: "", venue: "" },
  },
  {
    key: "news",
    label: "Notícias",
    hint: "A matéria destacada é a que estiver marcada como destaque.",
    fields: [
      { name: "title", label: "Título", type: "text", wide: true },
      { name: "tag", label: "Editoria", type: "text" },
      { name: "date", label: "Data", type: "date" },
      { name: "excerpt", label: "Resumo", type: "text", wide: true },
      { name: "image", label: "Imagem do destaque (/images/…)", type: "text", wide: true },
      { name: "featured", label: "Destaque", type: "checkbox" },
    ],
    blank: {
      title: "",
      tag: "",
      date: "",
      excerpt: "",
      image: "",
      featured: false,
    },
  },
  {
    key: "plans",
    label: "Valores",
    hint: "Licenças exibidas na seção de filiação.",
    fields: [
      { name: "name", label: "Nome da licença", type: "text" },
      { name: "price", label: "Preço", type: "text" },
      { name: "detail", label: "Descrição", type: "text", wide: true },
      { name: "highlight", label: "Destacar", type: "checkbox" },
    ],
    blank: { name: "", price: "", detail: "", highlight: false },
  },
  {
    key: "results",
    label: "Resultados",
    hint: "Resultados de lutas publicados por evento.",
    fields: [
      { name: "event_id", label: "ID do evento", type: "number" },
      { name: "modality", label: "Modalidade", type: "text" },
      { name: "athlete_a", label: "Atleta A", type: "text", wide: true },
      { name: "athlete_b", label: "Atleta B", type: "text", wide: true },
      { name: "winner", label: "Vencedor", type: "text", wide: true },
      { name: "method", label: "Método", type: "text" },
      { name: "round", label: "Round", type: "text" },
    ],
    blank: {
      event_id: 1,
      modality: "Taekwondo",
      athlete_a: "",
      athlete_b: "",
      winner: "",
      method: "",
      round: "",
    },
  },
  {
    key: "signups",
    label: "Inscrições",
    hint: "Inscrições recebidas pelos eventos (somente leitura/exclusão).",
    fields: [
      { name: "event_id", label: "ID do evento", type: "number" },
      { name: "name", label: "Nome", type: "text", wide: true },
      { name: "email", label: "E-mail", type: "text", wide: true },
      { name: "phone", label: "Telefone", type: "text" },
    ],
    blank: { event_id: 1, name: "", email: "", phone: "" },
  },
];

type Session = {
  user: { sub: string; name?: string | null; email?: string | null } | null;
  admin: boolean;
  bootstrap: boolean;
};

const input =
  "w-full border border-line bg-ink px-3 py-2.5 text-[13.5px] text-cream outline-none transition placeholder:text-mute/60 focus:border-gold";

export default function AdminApp() {
  const [session, setSession] = useState<Session | null>(null);
  const [tab, setTab] = useState<Tab>(TABS[0]);
  const [rows, setRows] = useState<Record<string, Fields[]>>({});
  const [form, setForm] = useState<Fields | null>(null);
  const [editing, setEditing] = useState<number | null>(null);
  const [rankingDate, setRankingDate] = useState("");
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const loadRows = useCallback(async () => {
    // Endpoint autenticado e sem cache: o painel vê a alteração na hora.
    const response = await fetch("/api/admin/content", { cache: "no-store" });
    if (!response.ok) return;
    const data = await response.json();
    setRows({
      fighters: data.fighters ?? [],
      events: data.events ?? [],
      news: [data.news?.featured, ...(data.news?.items ?? [])].filter(Boolean),
      plans: data.plans ?? [],
      results: data.results ?? [],
      signups: data.signups ?? [],
    });
    setRankingDate(data.rankingUpdatedAt ?? "");
  }, []);

  const loadSession = useCallback(async () => {
    const response = await fetch("/api/admin/session", { cache: "no-store" });
    if (!response.ok) {
      setSession({ user: null, admin: false, bootstrap: false });
      return;
    }
    setSession(await response.json());
  }, []);

  useEffect(() => {
    void loadSession();
  }, [loadSession]);

  useEffect(() => {
    if (session?.admin) void loadRows();
  }, [session?.admin, loadRows]);

  const send = async (path: string, method: string, body?: unknown) => {
    setBusy(true);
    setError("");
    setStatus("");
    try {
      const response = await fetch(path, {
        method,
        cache: "no-store",
        headers: body ? { "content-type": "application/json" } : undefined,
        body: body ? JSON.stringify(body) : undefined,
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setError(data.error || "Não foi possível salvar.");
        return false;
      }
      await loadRows();
      setStatus("Alteração salva.");
      return true;
    } finally {
      setBusy(false);
    }
  };

  const saveEntry = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form) return;
    const ok = await send(
      `/api/admin/${tab.key}${editing ? `/${editing}` : ""}`,
      editing ? "PUT" : "POST",
      form,
    );
    if (ok) {
      setForm(null);
      setEditing(null);
    }
  };

  const removeEntry = async (id: number, label: string) => {
    if (!window.confirm(`Remover “${label}”?`)) return;
    await send(`/api/admin/${tab.key}/${id}`, "DELETE");
  };

  const claim = async () => {
    if (await send("/api/admin/claim", "POST")) {
      await loadSession();
    }
  };

  return (
    <div className="min-h-screen bg-ink text-cream">
      <header className="border-b border-line">
        <div className="mx-auto flex w-full max-w-[1100px] items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <a href="/" aria-label="Voltar ao site">
            <Logo />
          </a>
          <div className="flex items-center gap-3">
            {session?.user ? (
              <>
                <span className="hidden text-[11px] text-mute sm:block">
                  {session.user.name || session.user.email || "Conta Freebuff"}
                </span>
                <form method="post" action="/auth/freebuff/signout">
                  <button type="submit" className={`${btnGhost} px-4 py-2`}>
                    Sair
                  </button>
                </form>
              </>
            ) : null}
            <a href="/" className={`${btnGhost} px-4 py-2`}>
              Ver site
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[1100px] px-5 py-10 sm:px-8">
        <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-gold">
          Área administrativa
        </p>
        <h1 className="mt-3 font-display text-3xl leading-tight sm:text-4xl">
          Conteúdo da Kombat Brasil
        </h1>

        {!session ? (
          <p className="mt-8 text-[13px] text-mute">Carregando…</p>
        ) : !session.user ? (
          <div className="mt-8 max-w-md border border-line bg-ink-2 p-6">
            <p className="text-[13.5px] leading-relaxed text-cream/80">
              Entre com sua conta Freebuff para editar o ranking, os eventos, as
              notícias e os valores do site.
            </p>
            <a href="/auth/freebuff/signin?returnTo=/admin" className={`${btnGold} mt-5 w-full`}>
              Entrar com Freebuff
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </div>
        ) : !session.admin ? (
          <div className="mt-8 max-w-md border border-line bg-ink-2 p-6">
            <p className="text-[13.5px] leading-relaxed text-cream/80">
              Você entrou como{" "}
              <strong className="text-gold">{session.user.email || session.user.name || "conta Freebuff"}</strong>{" "}
              e ainda não é administrador.
            </p>
            {session.bootstrap ? (
              <button type="button" onClick={claim} className={`${btnGold} mt-5 w-full`} disabled={busy}>
                Assumir como administrador
              </button>
            ) : (
              <p className="mt-3 text-[12px] text-mute">
                Peça a um administrador para liberar o seu acesso.
              </p>
            )}
          </div>
        ) : (
          <>
            <div className="mt-8 flex flex-wrap gap-2">
              {TABS.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => {
                    setTab(item);
                    setForm(null);
                    setEditing(null);
                    setError("");
                    setStatus("");
                  }}
                  className={`border px-4 py-2 text-[10.5px] font-bold uppercase tracking-[0.16em] transition ${
                    tab.key === item.key
                      ? "border-gold bg-gold text-ink"
                      : "border-line text-cream/70 hover:border-gold/50 hover:text-gold"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <p className="max-w-xl text-[12.5px] text-mute">{tab.hint}</p>
              <button
                type="button"
                onClick={() => {
                  setEditing(null);
                  setForm({ ...tab.blank });
                  setError("");
                  setStatus("");
                }}
                className={btnGold}
              >
                Adicionar
              </button>
            </div>

            {tab.key === "fighters" && (
              <div className="mt-5 flex flex-wrap items-end gap-3 border border-line bg-ink-2 p-4">
                <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-mute">
                  Ranking atualizado em
                  <input
                    className={`${input} mt-1 w-56`}
                    value={rankingDate}
                    onChange={(event) => setRankingDate(event.target.value)}
                    placeholder="25/10/2026"
                  />
                </label>
                <button
                  type="button"
                  onClick={() => void send("/api/admin/settings", "POST", { rankingUpdatedAt: rankingDate })}
                  className={`${btnGhost} px-4 py-2.5`}
                  disabled={busy}
                >
                  Salvar data
                </button>
              </div>
            )}

            {error && (
              <p className="mt-5 border border-gold/40 bg-gold/[0.08] px-3 py-2 text-[12px] text-gold">
                {error}
              </p>
            )}
            {status && !error && <p className="mt-5 text-[12px] text-mute">{status}</p>}

            {form && (
              <form onSubmit={saveEntry} className="mt-6 border border-gold/40 bg-ink-2 p-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  {tab.fields.map((field) => (
                    <label
                      key={field.name}
                      className={`text-[10px] font-bold uppercase tracking-[0.2em] text-mute ${
                        field.wide ? "sm:col-span-2" : ""
                      }`}
                    >
                      {field.label}
                      {field.type === "checkbox" ? (
                        <span className="mt-2 flex items-center gap-2">
                          <input
                            type="checkbox"
                            checked={Boolean(form[field.name])}
                            onChange={(event) =>
                              setForm({ ...form, [field.name]: event.target.checked })
                            }
                            className="h-4 w-4 accent-[#c9a832]"
                          />
                          <span className="text-[11px] normal-case tracking-normal text-cream/70">
                            marcar
                          </span>
                        </span>
                      ) : (
                        <input
                          type={field.type}
                          className={`${input} mt-1`}
                          value={String(form[field.name] ?? "")}
                          onChange={(event) =>
                            setForm({
                              ...form,
                              [field.name]:
                                field.type === "number" ? Number(event.target.value) : event.target.value,
                            })
                          }
                          required={["name", "title", "price", "date", "tag", "excerpt", "city", "uf", "detail", "modality", "division"].includes(
                            field.name,
                          )}
                        />
                      )}
                    </label>
                  ))}
                </div>
                <div className="mt-5 flex flex-wrap gap-3">
                  <button type="submit" className={btnGold} disabled={busy}>
                    {editing ? "Salvar alterações" : "Adicionar"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setForm(null);
                      setEditing(null);
                    }}
                    className={btnGhost}
                  >
                    Cancelar
                  </button>
                </div>
              </form>
            )}

            <div className="mt-8 overflow-x-auto border border-line">
              <table className="w-full min-w-[640px] border-collapse text-left text-[12.5px]">
                <thead>
                  <tr className="border-b border-line text-[9.5px] uppercase tracking-[0.18em] text-mute">
                    {tab.fields.slice(0, 4).map((field) => (
                      <th key={field.name} scope="col" className="px-3 py-2.5 font-bold">
                        {field.label}
                      </th>
                    ))}
                    <th scope="col" className="px-3 py-2.5 text-right font-bold">
                      Ações
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {(rows[tab.key] ?? []).map((row) => (
                    <tr key={String(row.id)} className="border-b border-line/70">
                      {tab.fields.slice(0, 4).map((field) => (
                        <td key={field.name} className="px-3 py-2.5 text-cream/80">
                          {field.type === "checkbox"
                            ? row[field.name]
                              ? "sim"
                              : "não"
                            : String(row[field.name] ?? "—")}
                        </td>
                      ))}
                      <td className="px-3 py-2.5 text-right">
                        <div className="flex justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setEditing(Number(row.id));
                              setForm({ ...(tab.blank as Fields), ...row });
                              setError("");
                              setStatus("");
                            }}
                            className="border border-line px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-cream/70 transition hover:border-gold hover:text-gold"
                          >
                            Editar
                          </button>
                          <button
                            type="button"
                            onClick={() => void removeEntry(Number(row.id), String(row[tab.fields[0].name] ?? row.id))}
                            className="border border-line px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-cream/70 transition hover:border-gold hover:text-gold"
                          >
                            Excluir
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {(rows[tab.key] ?? []).length === 0 && (
                    <tr>
                      <td colSpan={tab.fields.slice(0, 4).length + 1} className="px-3 py-6 text-mute">
                        Nenhum registro ainda.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
