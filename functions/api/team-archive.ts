import { json, type PagesContext } from "../_lib/env";
import { mapPastTeamRow, type PastTeamRow } from "../_lib/mappers";

export async function onRequestGet({ env }: PagesContext) {
  const { results } = await env.DB.prepare(
    "SELECT * FROM past_team_members ORDER BY cohort DESC, sort_order ASC, name ASC"
  ).all<PastTeamRow>();

  const cohortMap = new Map<
    string,
    {
      cohort: string;
      announcementUrl?: string;
      members: ReturnType<typeof mapPastTeamRow>[];
    }
  >();

  for (const row of results) {
    const mapped = mapPastTeamRow(row);
    let group = cohortMap.get(row.cohort);
    if (!group) {
      group = {
        cohort: row.cohort,
        ...(row.announcement_url
          ? { announcementUrl: row.announcement_url }
          : {}),
        members: [],
      };
      cohortMap.set(row.cohort, group);
    } else if (!group.announcementUrl && row.announcement_url) {
      group.announcementUrl = row.announcement_url;
    }
    group.members.push(mapped);
  }

  return json(
    { cohorts: Array.from(cohortMap.values()) },
    200,
    { "Cache-Control": "public, max-age=0, must-revalidate" }
  );
}
