"use client";

import { useState } from "react";
import ChromaGrid, { type ChromaGridItem } from "@/components/ChromaGrid";
import { useTheme } from "@/components/gdg/theme-provider";
import { GDG_EVENTS, getEventHref, getEventActions, type EventSeason } from "@/lib/events";
import { cn } from "@/lib/utils";

type EventsFilter = "all" | EventSeason;

const FILTER_TABS = [
  { id: "all", label: `All Events (${GDG_EVENTS.length})` },
  ...Array.from(new Set(GDG_EVENTS.map((event) => event.season)), (id) => ({
    id,
    label: `${id} (${GDG_EVENTS.filter((event) => event.season === id).length})`,
  })),
] as const satisfies readonly {
  readonly id: EventsFilter;
  readonly label: string;
}[];

export function EventsPageView() {
  const [filter, setFilter] = useState<EventsFilter>("all");
  const { isDark } = useTheme();

  const filteredEvents =
    filter === "all"
      ? GDG_EVENTS
      : GDG_EVENTS.filter((event) => event.season === filter);

  const items: ChromaGridItem[] = filteredEvents.map((event) => ({
    image: event.image,
    poster: "poster" in event && event.poster,
    title: event.name,
    subtitle: `${event.type} · ${event.date}`,
    accent: event.accentColor,
    url: getEventHref(event.slug),
    actions: getEventActions(event, "card"),
    alt: `${event.name} — GDG HBTU`,
  }));

  return (
    <section className="mx-auto max-w-[1360px] px-6 py-14 sm:px-10 lg:px-14 lg:py-20">
      <div className="mb-10 flex flex-col justify-between gap-6 border-b border-[#dfd7c7] pb-8 sm:flex-row sm:items-end dark:border-[#2a2620]">
        <div>
          <div className="mb-2 flex items-center gap-2.5">
            <span
              className="size-2 rounded-full bg-[#ea4335]"
              aria-hidden="true"
            />
            <span className="font-mono text-[12px] font-semibold tracking-[0.14em] text-[#7a7265] uppercase dark:text-[#9e9587]">
              GDG HBTU · EVENTS
            </span>
          </div>
          <h1 className="font-serif text-[32px] font-bold tracking-[-0.015em] text-[#1e1c19] sm:text-[42px] dark:text-[#f3ede0]">
            All Events
          </h1>
          <p className="mt-2 max-w-[56ch] text-[15px] leading-relaxed text-[#5c554b] dark:text-[#b7aea0]">
            Workshops, national hackathons, study jams, and tech conferences
            hosted by Google Developer Group on Campus, HBTU Kanpur.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter events by season"
          className="inline-flex w-fit flex-wrap items-center gap-1.5 rounded-[4px] border border-[#dcd4c3] bg-[#f9f5ec] p-1 dark:border-[#2e2a24] dark:bg-[#1b1916]"
        >
          {FILTER_TABS.map((tab) => {
            const isSelected = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setFilter(tab.id)}
                className={cn(
                  "rounded-[2px] px-3.5 py-1.5 text-[12px] font-semibold tracking-[0.06em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4285f4]",
                  isSelected
                    ? "bg-[#1e1c19] text-[#f6f0e4] dark:bg-[#f3ede0] dark:text-[#131210]"
                    : "text-[#5c554b] hover:bg-[#ede5d4] hover:text-[#1e1c19] dark:text-[#9e9587] dark:hover:bg-[#26221d] dark:hover:text-[#f3ede0]"
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <ChromaGrid
        key={`${filter}-${isDark ? "dark" : "light"}`}
        items={items}
        columns={3}
        minCardWidth={260}
        gap={20}
        radius={320}
        grayscale={0.45}
        dim={0.08}
        glow={0.65}
        borderGlow={1}
        aspectRatio="4 / 3"
        cardRadius={12}
        theme={isDark ? "dark" : "light"}
      />
    </section>
  );
}
