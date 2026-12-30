import { requireAdmin } from "../../_lib/auth";
import { json, type PagesContext } from "../../_lib/env";
import { mapEventRow, type EventRow } from "../../_lib/mappers";

type EventPayload = {
  slug?: string;
  previousSlug?: string;
  name?: string;
  date?: string;
  isoDate?: string | null;
  image?: string;
  poster?: boolean;
  about?: string;
  link?: string | null;
  instagramPost?: string | null;
  season?: string;
  type?: string;
  accentColor?: string;
  sortOrder?: number;
  details?: {
    sessionTitle?: string;
    schedule?: string;
    venue?: string;
    format?: string;
    organizer?: string;
    description?: string[];
  } | null;
};

function sanitizeSlug(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function ensureUniqueSlug(
  db: PagesContext["env"]["DB"],
  baseSlug: string
): Promise<string> {
  const base = baseSlug || `event-${Date.now()}`;
  let candidate = base;
  let suffix = 2;
  while (true) {
    const existing = await db
      .prepare("SELECT slug FROM events WHERE slug = ?")
      .bind(candidate)
      .first<{ slug: string }>();
    if (!existing) {
      return candidate;
    }
    candidate = `${base}-${suffix}`;
    suffix += 1;
  }
}

export async function onRequestPost({ request, env }: PagesContext) {
  const denied = await requireAdmin(request, env);
  if (denied) return denied;

  let body: EventPayload;
  try {
    body = (await request.json()) as EventPayload;
  } catch {
    return json({ error: "Invalid JSON" }, 400);
  }

  const name = String(body.name ?? "").trim();
  const isEdit = Boolean(body.previousSlug?.trim());
  const slug = isEdit
    ? sanitizeSlug(String(body.previousSlug))
    : await ensureUniqueSlug(env.DB, sanitizeSlug(name));
  const date = String(body.date ?? "").trim();
  const image = String(body.image ?? "").trim();
  const about = String(body.about ?? "").trim();
  const type = String(body.type ?? "Event").trim();
  const accentColor = String(body.accentColor ?? "#4285f4").trim();
  const isoDate = body.isoDate ? String(body.isoDate).trim() : null;
  const season = String(
    body.season ?? (isoDate ? isoDate.slice(0, 4) : "Coming soon")
  ).trim();
  const link = body.link ? String(body.link).trim() : null;
  const instagramPost = body.instagramPost
    ? String(body.instagramPost).trim()
    : null;
  const poster = body.poster ? 1 : 0;

  if (!slug || !name || !date || !image || !about) {
    return json({ error: "name, date, image, and about are required" }, 400);
  }

  let detailsJson: string | null = null;
  if (body.details) {
    const cleaned = {
      ...(body.details.sessionTitle?.trim()
        ? { sessionTitle: body.details.sessionTitle.trim() }
        : {}),
      ...(body.details.schedule?.trim()
        ? { schedule: body.details.schedule.trim() }
        : {}),
      ...(body.details.venue?.trim() ? { venue: body.details.venue.trim() } : {}),
      ...(body.details.format?.trim()
        ? { format: body.details.format.trim() }
        : {}),
      ...(body.details.organizer?.trim()
        ? { organizer: body.details.organizer.trim() }
        : {}),
      ...(body.details.description &&
      body.details.description.map((p) => p.trim()).filter(Boolean).length > 0
        ? {
            description: body.details.description
              .map((p) => p.trim())
              .filter(Boolean),
          }
        : {}),
    };
    if (Object.keys(cleaned).length > 0) {
      detailsJson = JSON.stringify(cleaned);
    }
  }

  let sortOrder =
    typeof body.sortOrder === "number" && Number.isFinite(body.sortOrder)
      ? body.sortOrder
      : null;

  if (sortOrder === null) {
    const existing = await env.DB.prepare(
      "SELECT sort_order FROM events WHERE slug = ?"
    )
      .bind(body.previousSlug || slug)
      .first<{ sort_order: number }>();

    if (existing) {
      sortOrder = existing.sort_order;
    } else {
      const minRow = await env.DB.prepare(
        "SELECT MIN(sort_order) AS min_order FROM events"
      ).first<{ min_order: number | null }>();
      sortOrder = (minRow?.min_order ?? 0) - 1;
    }
  }

  if (body.previousSlug && body.previousSlug !== slug) {
    await env.DB.prepare("DELETE FROM events WHERE slug = ?")
      .bind(body.previousSlug)
      .run();
  }

  await env.DB.prepare(
    `INSERT INTO events (slug, name, date, iso_date, image, poster, about, link, instagram_post, season, type, accent_color, details_json, sort_order)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(slug) DO UPDATE SET
       name = excluded.name,
       date = excluded.date,
       iso_date = excluded.iso_date,
       image = excluded.image,
       poster = excluded.poster,
       about = excluded.about,
       link = excluded.link,
       instagram_post = excluded.instagram_post,
       season = excluded.season,
       type = excluded.type,
       accent_color = excluded.accent_color,
       details_json = excluded.details_json,
       sort_order = excluded.sort_order`
  )
    .bind(
      slug,
      name,
      date,
      isoDate,
      image,
      poster,
      about,
      link,
      instagramPost,
      season,
      type,
      accentColor,
      detailsJson,
      sortOrder
    )
    .run();

  const saved = await env.DB.prepare("SELECT * FROM events WHERE slug = ?")
    .bind(slug)
    .first<EventRow>();

  return json({ event: saved ? mapEventRow(saved) : null });
}

export async function onRequestDelete({ request, env }: PagesContext) {
  const denied = await requireAdmin(request, env);
  if (denied) return denied;

  const slug = new URL(request.url).searchParams.get("slug")?.trim();
  if (!slug) {
    return json({ error: "Missing slug" }, 400);
  }

  const existing = await env.DB.prepare(
    "SELECT image FROM events WHERE slug = ?"
  )
    .bind(slug)
    .first<{ image: string }>();

  await env.DB.prepare("DELETE FROM events WHERE slug = ?").bind(slug).run();

  if (existing?.image?.startsWith("/api/assets/")) {
    const key = existing.image.slice("/api/assets/".length);
    await env.MEDIA_BUCKET.delete(key);
  }

  return json({ deleted: slug });
}
