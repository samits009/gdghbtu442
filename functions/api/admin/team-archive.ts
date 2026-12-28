import { requireAdmin } from "../../_lib/auth";
import { json, type PagesContext } from "../../_lib/env";
import { mapPastTeamRow, type PastTeamRow } from "../../_lib/mappers";

type PastTeamPayload = {
  id?: string;
  cohort?: string;
  name?: string;
  role?: string;
  branch?: string;
  image?: string;
  linkedinHref?: string;
  slide?: number | null;
  announcementUrl?: string | null;
  accentColor?: string;
  sortOrder?: number;
};

function makeArchiveId(cohort: string, name: string): string {
  const cleanCohort = cohort
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-]+/g, "-");
  const cleanName = name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return `archive-${cleanCohort}-${cleanName || Date.now()}`;
}

export async function onRequestPost({ request, env }: PagesContext) {
  const denied = await requireAdmin(request, env);
  if (denied) return denied;

  let body: PastTeamPayload;
  try {
    body = (await request.json()) as PastTeamPayload;
  } catch {
    return json({ error: "Invalid JSON" }, 400);
  }

  const cohort = String(body.cohort ?? "2025-26").trim();
  const name = String(body.name ?? "").trim();
  const role = String(body.role ?? "").trim();
  const branch = String(body.branch ?? "").trim();
  const image = String(body.image ?? "").trim();
  const linkedinHref = String(body.linkedinHref ?? "").trim();
  const accentColor = String(body.accentColor ?? "#4285f4").trim();
  const slide =
    typeof body.slide === "number" && Number.isFinite(body.slide)
      ? body.slide
      : null;
  const announcementUrl = body.announcementUrl
    ? String(body.announcementUrl).trim()
    : null;

  if (!cohort || !name || !role || !branch || !image || !linkedinHref) {
    return json(
      {
        error:
          "cohort, name, role, branch, image, and linkedinHref are required",
      },
      400
    );
  }

  const id = body.id?.trim() || makeArchiveId(cohort, name);

  let sortOrder =
    typeof body.sortOrder === "number" && Number.isFinite(body.sortOrder)
      ? body.sortOrder
      : null;

  if (sortOrder === null) {
    const existing = await env.DB.prepare(
      "SELECT sort_order FROM past_team_members WHERE id = ?"
    )
      .bind(id)
      .first<{ sort_order: number }>();

    if (existing) {
      sortOrder = existing.sort_order;
    } else {
      const maxRow = await env.DB.prepare(
        "SELECT MAX(sort_order) AS max_order FROM past_team_members WHERE cohort = ?"
      )
        .bind(cohort)
        .first<{ max_order: number | null }>();
      sortOrder = (maxRow?.max_order ?? -1) + 1;
    }
  }

  await env.DB.prepare(
    `INSERT INTO past_team_members (id, cohort, name, role, branch, image, linkedin_href, slide, announcement_url, accent_color, sort_order)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(id) DO UPDATE SET
       cohort = excluded.cohort,
       name = excluded.name,
       role = excluded.role,
       branch = excluded.branch,
       image = excluded.image,
       linkedin_href = excluded.linkedin_href,
       slide = excluded.slide,
       announcement_url = excluded.announcement_url,
       accent_color = excluded.accent_color,
       sort_order = excluded.sort_order`
  )
    .bind(
      id,
      cohort,
      name,
      role,
      branch,
      image,
      linkedinHref,
      slide,
      announcementUrl,
      accentColor,
      sortOrder
    )
    .run();

  const saved = await env.DB.prepare(
    "SELECT * FROM past_team_members WHERE id = ?"
  )
    .bind(id)
    .first<PastTeamRow>();

  return json({ member: saved ? mapPastTeamRow(saved) : null });
}

export async function onRequestDelete({ request, env }: PagesContext) {
  const denied = await requireAdmin(request, env);
  if (denied) return denied;

  const id = new URL(request.url).searchParams.get("id")?.trim();
  if (!id) {
    return json({ error: "Missing id" }, 400);
  }

  const existing = await env.DB.prepare(
    "SELECT image FROM past_team_members WHERE id = ?"
  )
    .bind(id)
    .first<{ image: string }>();

  await env.DB.prepare("DELETE FROM past_team_members WHERE id = ?")
    .bind(id)
    .run();

  if (existing?.image?.startsWith("/api/assets/")) {
    const key = existing.image.slice("/api/assets/".length);
    await env.MEDIA_BUCKET.delete(key);
  }

  return json({ deleted: id });
}
