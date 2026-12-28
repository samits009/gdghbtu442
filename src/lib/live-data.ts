"use client";

import { useEffect, useState } from "react";
import { GDG_EVENTS, type GdgEvent } from "@/lib/events";
import {
  MEDIA_ITEMS,
  TEAM_CATEGORIES,
  type MediaCarouselItem,
  type TeamCategory,
} from "@/lib/site-data";
import {
  PAST_TEAM_COHORTS,
  type PastTeamCohort,
} from "@/lib/team-archive";

export type LiveMediaItem = MediaCarouselItem & {
  readonly id?: string;
  readonly sortOrder?: number;
};

export function useLiveEvents(): readonly GdgEvent[] {
  const [events, setEvents] = useState<readonly GdgEvent[]>(GDG_EVENTS);

  useEffect(() => {
    let active = true;
    fetch("/api/events")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { events?: GdgEvent[] } | null) => {
        if (active && data?.events && Array.isArray(data.events)) {
          setEvents(data.events);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  return events;
}

export function useLiveEvent(
  slug: string,
  initialEvent?: GdgEvent | null
): { readonly event: GdgEvent | null; readonly loading: boolean } {
  const [event, setEvent] = useState<GdgEvent | null>(initialEvent ?? null);
  const [loading, setLoading] = useState<boolean>(!initialEvent);

  useEffect(() => {
    if (!slug) {
      setLoading(false);
      return;
    }
    let active = true;
    fetch(`/api/events/${encodeURIComponent(slug)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { event?: GdgEvent } | null) => {
        if (!active) return;
        if (data?.event) {
          setEvent(data.event);
        }
        setLoading(false);
      })
      .catch(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [slug]);

  return { event, loading };
}

export function useLiveTeam(): readonly TeamCategory[] {
  const [categories, setCategories] =
    useState<readonly TeamCategory[]>(TEAM_CATEGORIES);

  useEffect(() => {
    let active = true;
    fetch("/api/team")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { categories?: TeamCategory[] } | null) => {
        if (active && data?.categories && Array.isArray(data.categories)) {
          setCategories(data.categories);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  return categories;
}

export function useLiveMedia(): readonly LiveMediaItem[] {
  const [items, setItems] = useState<readonly LiveMediaItem[]>(MEDIA_ITEMS);

  useEffect(() => {
    let active = true;
    fetch("/api/media")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { items?: LiveMediaItem[] } | null) => {
        if (active && data?.items && Array.isArray(data.items)) {
          setItems(data.items);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  return items;
}

export function useLiveTeamArchive(): readonly PastTeamCohort[] {
  const [cohorts, setCohorts] =
    useState<readonly PastTeamCohort[]>(PAST_TEAM_COHORTS);

  useEffect(() => {
    let active = true;
    fetch("/api/team-archive")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { cohorts?: PastTeamCohort[] } | null) => {
        if (active && data?.cohorts && Array.isArray(data.cohorts)) {
          setCohorts(data.cohorts);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  return cohorts;
}
