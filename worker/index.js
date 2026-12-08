import { createFreebuffAuth, isSameOriginRequest } from "@freebuff/auth";

import {
  RANKING_UPDATED_AT,
  events as staticEvents,
  featuredNews,
  licensingPlans,
  news as staticNews,
  rankedFighters,
} from "../src/data/site.ts";

const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS meta (key TEXT PRIMARY KEY, value TEXT)`,
  `CREATE TABLE IF NOT EXISTS admins (sub TEXT PRIMARY KEY, email TEXT, name TEXT, created_at TEXT NOT NULL DEFAULT (datetime('now')))`,
  `CREATE TABLE IF NOT EXISTS fighters (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, modality TEXT NOT NULL, division TEXT NOT NULL, rank INTEGER NOT NULL, wins INTEGER NOT NULL DEFAULT 0, losses INTEGER NOT NULL DEFAULT 0, finishes INTEGER NOT NULL DEFAULT 0, title TEXT)`,
  `CREATE TABLE IF NOT EXISTS events (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, city TEXT NOT NULL, uf TEXT NOT NULL, venue TEXT, date TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS news (id INTEGER PRIMARY KEY AUTOINCREMENT, date TEXT NOT NULL, tag TEXT NOT NULL, title TEXT NOT NULL, excerpt TEXT NOT NULL, image TEXT, featured INTEGER NOT NULL DEFAULT 0)`,
  `CREATE TABLE IF NOT EXISTS plans (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, detail TEXT NOT NULL, price TEXT NOT NULL, highlight INTEGER NOT NULL DEFAULT 0)`,
  `CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT)`,
  `CREATE TABLE IF NOT EXISTS event_signups (id INTEGER PRIMARY KEY AUTOINCREMENT, event_id INTEGER NOT NULL, name TEXT NOT NULL, email TEXT NOT NULL, phone TEXT, created_at TEXT NOT NULL DEFAULT (datetime('now')), UNIQUE(event_id, email))`,
  `CREATE TABLE IF NOT EXISTS event_results (id INTEGER PRIMARY KEY AUTOINCREMENT, event_id INTEGER NOT NULL, modality TEXT, athlete_a TEXT NOT NULL, athlete_b TEXT NOT NULL, winner TEXT, method TEXT, round TEXT, created_at TEXT NOT NULL DEFAULT (datetime('now')))`,
];

/** Campos aceitos por coleção, na ordem em que aparecem no formulário. */
const COLLECTIONS = {
  fighters: {
    fields: [
      ["name", "text"],
      ["modality", "text"],
      ["division", "text"],
      ["rank", "number"],
      ["wins", "number"],
      ["losses", "number"],
      ["finishes", "number"],
      ["title", "text"],
    ],
    required: ["name", "modality", "division", "rank"],
  },
  events: {
    fields: [
      ["name", "text"],
      ["city", "text"],
      ["uf", "text"],
      ["venue", "text"],
      ["date", "date"],
    ],
    required: ["name", "city", "uf", "date"],
  },
  news: {
    fields: [
      ["date", "date"],
      ["tag", "text"],
      ["title", "text"],
      ["excerpt", "text"],
      ["image", "text"],
      ["featured", "boolean"],
    ],
    required: ["date", "tag", "title", "excerpt"],
  },
  plans: {
    fields: [
      ["name", "text"],
      ["detail", "text"],
      ["price", "text"],
      ["highlight", "boolean"],
    ],
    required: ["name", "detail", "price"],
  },
  signups: {
    fields: [
      ["event_id", "number"],
      ["name", "text"],
      ["email", "text"],
      ["phone", "text"],
    ],
    required: ["event_id", "name", "email"],
  },
  results: {
    fields: [
      ["event_id", "number"],
      ["modality", "text"],
      ["athlete_a", "text"],
      ["athlete_b", "text"],
      ["winner", "text"],
      ["method", "text"],
      ["round", "text"],
    ],
    required: ["event_id", "athlete_a", "athlete_b"],
  },
};

let auth;
let dbReady;

function getAuth(env) {
  auth ??= createFreebuffAuth({
    clientId: env.FREEBUFF_CLIENT_ID,
    issuer: env.FREEBUFF_ISSUER,
    baseUrl: env.APP_ORIGIN,
    allowInsecureLocalhost: env.APP_ORIGIN.startsWith("http://"),
  });
  return auth;
}

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "private, no-store",
    },
  });

function initDb(env) {
  dbReady ??= (async () => {
    await env.DB.batch(SCHEMA.map((sql) => env.DB.prepare(sql)));

    // `INSERT OR IGNORE` decide quem semeia: só a requisição que criou a marca.
    const marker = await env.DB.prepare(
      "INSERT OR IGNORE INTO meta (key, value) VALUES ('seeded', '1')",
    ).run();
    if (marker.meta.changes !== 1) return;

    const statements = [
      ...rankedFighters.map((f) =>
        env.DB.prepare(
          "INSERT INTO fighters (name, modality, division, rank, wins, losses, finishes, title) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
        ).bind(f.name, f.modality, f.division, f.rank, f.wins, f.losses, f.finishes ?? 0, f.title ?? null),
      ),
      ...staticEvents.map((e) =>
        env.DB.prepare(
          "INSERT INTO events (name, city, uf, venue, date) VALUES (?, ?, ?, ?, ?)",
        ).bind(e.name, e.city, e.uf, e.venue ?? null, e.date),
      ),
      env.DB.prepare(
        "INSERT INTO news (date, tag, title, excerpt, image, featured) VALUES (?, ?, ?, ?, ?, 1)",
      ).bind(featuredNews.date, featuredNews.tag, featuredNews.title, featuredNews.excerpt, featuredNews.image),
      ...staticNews.map((n) =>
        env.DB.prepare(
          "INSERT INTO news (date, tag, title, excerpt, image, featured) VALUES (?, ?, ?, ?, NULL, 0)",
        ).bind(n.date, n.tag, n.title, n.excerpt),
      ),
      ...licensingPlans.map((p) =>
        env.DB.prepare(
          "INSERT INTO plans (name, detail, price, highlight) VALUES (?, ?, ?, ?)",
        ).bind(p.name, p.detail, p.price, p.highlight ? 1 : 0),
      ),
      env.DB.prepare(
        "INSERT OR REPLACE INTO settings (key, value) VALUES ('ranking_updated_at', ?)",
      ).bind(RANKING_UPDATED_AT),
    ];
    await env.DB.batch(statements);
  })();
  return dbReady;
}

async function readContent(env, includeSignups = false) {
  const tasks = [
    env.DB.prepare("SELECT * FROM fighters ORDER BY rank ASC, id ASC").all(),
    env.DB.prepare("SELECT * FROM events ORDER BY date").all(),
    env.DB.prepare("SELECT * FROM news ORDER BY date DESC, id DESC").all(),
    env.DB.prepare("SELECT * FROM plans ORDER BY id").all(),
    env.DB.prepare("SELECT value FROM settings WHERE key = 'ranking_updated_at'").first(),
    env.DB.prepare("SELECT * FROM event_results ORDER BY id").all(),
    env.DB.prepare("SELECT event_id, COUNT(*) AS c FROM event_signups GROUP BY event_id").all(),
  ];
  if (includeSignups) tasks.push(env.DB.prepare("SELECT * FROM event_signups ORDER BY id").all());
  const [fighters, events, news, plans, setting, results, signupCounts, signups] = await Promise.all(tasks);

  const countMap = {};
  for (const row of signupCounts.results ?? []) countMap[row.event_id] = row.c;

  const newsRows = news.results ?? [];
  const featured = newsRows.find((row) => row.featured === 1) ?? newsRows[0] ?? null;
  const toItem = (row) => ({
    id: row.id,
    date: row.date,
    tag: row.tag,
    title: row.title,
    excerpt: row.excerpt,
    image: row.image || undefined,
  });

  return {
    fighters: (fighters.results ?? []).map((row) => ({
      id: row.id,
      name: row.name,
      modality: row.modality,
      division: row.division,
      rank: row.rank,
      wins: row.wins,
      losses: row.losses,
      finishes: row.finishes,
      title: row.title || undefined,
    })),
    events: (events.results ?? []).map((row) => ({
      id: row.id,
      name: row.name,
      city: row.city,
      uf: row.uf,
      venue: row.venue || undefined,
      date: row.date,
      signups: countMap[row.id] ?? 0,
    })),
    results: (results.results ?? []).map((row) => ({
      id: row.id,
      eventId: row.event_id,
      modality: row.modality || undefined,
      athleteA: row.athlete_a,
      athleteB: row.athlete_b,
      winner: row.winner || undefined,
      method: row.method || undefined,
      round: row.round || undefined,
    })),
    news: {
      featured: featured ? toItem(featured) : null,
      items: newsRows.filter((row) => row !== featured).map(toItem),
    },
    plans: (plans.results ?? []).map((row) => ({
      id: row.id,
      name: row.name,
      detail: row.detail,
      price: row.price,
      highlight: row.highlight === 1,
    })),
    ...(includeSignups
      ? {
          signups: (signups?.results ?? []).map((row) => ({
            id: row.id,
            eventId: row.event_id,
            name: row.name,
            email: row.email,
            phone: row.phone || undefined,
            createdAt: row.created_at,
          })),
        }
      : {}),
    rankingUpdatedAt: setting?.value ?? RANKING_UPDATED_AT,
  };
}

async function isAdmin(env, sub) {
  const row = await env.DB.prepare("SELECT 1 AS ok FROM admins WHERE sub = ?").bind(sub).first();
  return Boolean(row);
}

async function adminCount(env) {
  const row = await env.DB.prepare("SELECT COUNT(*) AS c FROM admins").first();
  return row?.c ?? 0;
}

function parseEntry(collection, body) {
  const spec = COLLECTIONS[collection];
  if (!spec) return { error: "coleção desconhecida" };
  const values = {};
  for (const [field, type] of spec.fields) {
    const raw = body?.[field];
    if (type === "number") {
      if (raw === "" || raw === null || raw === undefined) continue;
      const n = Number(raw);
      if (!Number.isFinite(n)) return { error: `${field} inválido` };
      values[field] = n;
    } else if (type === "boolean") {
      values[field] = raw === true || raw === "true" || raw === 1 || raw === "1" ? 1 : 0;
    } else if (type === "date") {
      const text = typeof raw === "string" ? raw.trim() : "";
      if (text) {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) return { error: `${field} inválido` };
        const parsed = new Date(`${text}T00:00:00Z`);
        // Evita datas que "rolam" (ex.: 2026-02-30 vira 02/03).
        if (
          Number.isNaN(parsed.getTime()) ||
          parsed.getUTCFullYear() !== Number(text.slice(0, 4)) ||
          parsed.getUTCMonth() + 1 !== Number(text.slice(5, 7)) ||
          parsed.getUTCDate() !== Number(text.slice(8, 10))
        ) {
          return { error: `${field} inválido` };
        }
        values[field] = text;
      } else {
        values[field] = null;
      }
    } else {
      const text = typeof raw === "string" ? raw.trim() : "";
      if (text) values[field] = text;
      else values[field] = null;
    }
  }
  for (const field of spec.required) {
    if (values[field] === null || values[field] === undefined) {
      return { error: `preencha ${field}` };
    }
  }
  return { values };
}

async function requireAdmin(request, env, signedIn) {
  if (!isSameOriginRequest(request, env.APP_ORIGIN)) return { response: json({ error: "origem inválida" }, 403) };
  const user = await signedIn.getUser(request);
  if (!user) return { response: json({ error: "entre na sua conta" }, 401) };
  if (!(await isAdmin(env, user.sub))) return { response: json({ error: "sem permissão de administrador" }, 403) };
  return { user };
}

async function handleApi(request, env, signedIn) {
  const path = new URL(request.url).pathname;

  if (path === "/api/content" && request.method === "GET") {
    const content = await readContent(env);
    return new Response(JSON.stringify(content), {
      headers: {
        "content-type": "application/json; charset=utf-8",
        "cache-control": "public, max-age=20",
      },
    });
  }

  // Leitura sempre fresca para o painel: nada de cache público nem de CDN.
  if (path === "/api/admin/content" && request.method === "GET") {
    const user = await signedIn.getUser(request);
    if (!user) return json({ error: "entre na sua conta" }, 401);
    if (!(await isAdmin(env, user.sub))) return json({ error: "sem permissão de administrador" }, 403);
    return json(await readContent(env, true));
  }

  if (path === "/api/admin/session" && request.method === "GET") {
    const user = await signedIn.getUser(request);
    const admin = user ? await isAdmin(env, user.sub) : false;
    const bootstrap = !(await adminCount(env));
    return json({ user, admin, bootstrap });
  }

  if (path === "/api/admin/claim" && request.method === "POST") {
    if (!isSameOriginRequest(request, env.APP_ORIGIN)) return json({ error: "origem inválida" }, 403);
    const user = await signedIn.getUser(request);
    if (!user) return json({ error: "entre na sua conta" }, 401);
    // Um único statement condicional: só grava se a tabela ainda estiver vazia.
    // Duas requisições simultâneas não conseguem virar administrador.
    const claim = await env.DB.prepare(
      "INSERT INTO admins (sub, email, name) SELECT ?, ?, ? WHERE NOT EXISTS (SELECT 1 FROM admins)",
    )
      .bind(user.sub, user.email ?? null, user.name ?? null)
      .run();
    if (!claim.meta.changes) return json({ error: "já existe um administrador" }, 409);
    return json({ ok: true });
  }

  if (path === "/api/admin/settings" && request.method === "POST") {
    const guard = await requireAdmin(request, env, signedIn);
    if (guard.response) return guard.response;
    const body = await request.json().catch(() => null);
    const value = typeof body?.rankingUpdatedAt === "string" ? body.rankingUpdatedAt.trim().slice(0, 40) : "";
    if (!value) return json({ error: "data inválida" }, 400);
    await env.DB.prepare("INSERT OR REPLACE INTO settings (key, value) VALUES ('ranking_updated_at', ?)")
      .bind(value)
      .run();
    return json({ ok: true });
  }

  const signupMatch = path.match(/^\/api\/events\/(\d+)\/signup$/);
  if (signupMatch && request.method === "POST") {
    const eventId = Number(signupMatch[1]);
    const event = await env.DB.prepare("SELECT 1 AS ok FROM events WHERE id = ?").bind(eventId).first();
    if (!event) return json({ error: "evento não encontrado" }, 404);
    const body = await request.json().catch(() => null);
    const name = typeof body?.name === "string" ? body.name.trim().slice(0, 120) : "";
    const email = typeof body?.email === "string" ? body.email.trim().toLowerCase().slice(0, 160) : "";
    const phone = typeof body?.phone === "string" ? body.phone.trim().slice(0, 40) : "";
    if (!name || !email) return json({ error: "preencha nome e e-mail" }, 400);
    try {
      await env.DB.prepare(
        "INSERT INTO event_signups (event_id, name, email, phone) VALUES (?, ?, ?, ?)",
      )
        .bind(eventId, name, email, phone || null)
        .run();
    } catch {
      return json({ error: "e-mail já inscrito neste evento" }, 409);
    }
    return json({ ok: true });
  }

  const match = path.match(/^\/api\/admin\/(fighters|events|news|plans|signups|results)(?:\/(\d+))?$/);
  if (match) {
    const guard = await requireAdmin(request, env, signedIn);
    if (guard.response) return guard.response;
    const [, collection, id] = match;

    if (request.method === "DELETE") {
      if (!id) return json({ error: "informe o id" }, 400);
      await env.DB.prepare(`DELETE FROM ${collection} WHERE id = ?`).bind(Number(id)).run();
      return json({ ok: true });
    }

    if (request.method === "POST" || request.method === "PUT") {
      const body = await request.json().catch(() => null);
      const parsed = parseEntry(collection, body);
      if (parsed.error) return json({ error: parsed.error }, 400);
      const keys = Object.keys(parsed.values);
      // Destaque é exclusivo: limpar os outros e gravar a notícia vão no mesmo
      // batch (transação) — duas gravações simultâneas não deixam duas em destaque.
      const clearFeatured =
        collection === "news" && keys.includes("featured") && parsed.values.featured === 1
          ? env.DB.prepare("UPDATE news SET featured = 0")
          : null;

      if (id) {
        // Confere antes do batch para não limpar os destaques de um id inexistente.
        const exists = await env.DB.prepare(`SELECT 1 AS ok FROM ${collection} WHERE id = ?`)
          .bind(Number(id))
          .first();
        if (!exists) return json({ error: "registro não encontrado" }, 404);
        const sets = keys.map((key) => `${key} = ?`).join(", ");
        const update = env.DB.prepare(`UPDATE ${collection} SET ${sets} WHERE id = ?`)
          .bind(...keys.map((key) => parsed.values[key]), Number(id));
        const [, result] = await env.DB.batch(clearFeatured ? [clearFeatured, update] : [update]);
        if (!result.meta.changes) return json({ error: "registro não encontrado" }, 404);
        return json({ ok: true, id: Number(id) });
      }
      const placeholders = keys.map(() => "?").join(", ");
      const insert = env.DB.prepare(
        `INSERT INTO ${collection} (${keys.join(", ")}) VALUES (${placeholders})`,
      ).bind(...keys.map((key) => parsed.values[key]));
      const [, result] = await env.DB.batch(clearFeatured ? [clearFeatured, insert] : [insert]);
      return json({ ok: true, id: result.meta.last_row_id });
    }
  }

  return json({ error: "rota não encontrada" }, 404);
}

export default {
  async fetch(request, env) {
    const signedIn = getAuth(env);
    return signedIn.wrap(async (req) => {
      await initDb(env);
      const url = new URL(req.url);
      if (url.pathname.startsWith("/api/")) return handleApi(req, env, signedIn);
      return env.ASSETS.fetch(req);
    })(request);
  },
};
