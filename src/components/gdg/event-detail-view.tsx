"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  Layers,
  MapPin,
  Users,
} from "lucide-react";
import { getEventActions, type GdgEvent } from "@/lib/events";
import { useLiveEvent } from "@/lib/live-data";

type EventDetailViewProps = {
  readonly event: GdgEvent;
};

export function EventDetailView({ event: initialEvent }: EventDetailViewProps) {
  const { event: liveEvent } = useLiveEvent(initialEvent.slug, initialEvent);
  const event = liveEvent ?? initialEvent;
  const actions = getEventActions(event);
  const details = event.details;
  const paragraphs =
    details?.description && details.description.length > 0
      ? details.description
      : [event.about];

  const metaCards = [
    {
      label: "Date & Schedule",
      value: details?.schedule ?? event.date,
      icon: Calendar,
    },
    ...(details?.venue
      ? [
          {
            label: "Venue",
            value: details.venue,
            icon: MapPin,
          },
        ]
      : []),
    ...(details?.format
      ? [
          {
            label: "Format",
            value: details.format,
            icon: Layers,
          },
        ]
      : []),
    ...(details?.organizer
      ? [
          {
            label: "Organizer",
            value: details.organizer,
            icon: Users,
          },
        ]
      : []),
  ];

  return (
    <article className="w-full">
      <div className="relative h-[300px] w-full overflow-hidden sm:h-[360px] lg:hidden">
        <img
          src={event.image}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 size-full scale-110 object-cover opacity-50 blur-2xl"
        />
        <img
          src={event.image}
          alt={`${event.name} — GDG HBTU`}
          fetchPriority="high"
          decoding="async"
          className={
            event.poster
              ? "relative z-[1] mx-auto size-full object-contain px-4 pb-12 pt-5"
              : "relative z-[1] size-full object-cover object-center"
          }
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-[58%] bg-[linear-gradient(to_top,#f6f0e4_0%,rgba(246,240,228,0.92)_24%,rgba(246,240,228,0.52)_56%,rgba(246,240,228,0)_100%)] dark:bg-[linear-gradient(to_top,#131210_0%,rgba(19,18,16,0.92)_24%,rgba(19,18,16,0.52)_56%,rgba(19,18,16,0)_100%)]"
        />
      </div>

      <div className="relative z-10 mx-auto -mt-12 max-w-[1200px] px-6 pb-12 sm:px-10 lg:mt-0 lg:px-14 lg:py-16">
        <div className="mb-8 hidden flex-wrap items-center justify-between gap-4 border-b border-[#dfd7c7] pb-5 lg:flex dark:border-[#2a2620]">
          <Link
            href="/events"
            className="inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.12em] text-[#5c554b] uppercase transition-colors hover:text-[#1e1c19] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4285f4] dark:text-[#9e9587] dark:hover:text-[#f3ede0]"
          >
            <ArrowLeft className="size-3.5" />
            <span>Back to All Events</span>
          </Link>

          <div className="flex items-center gap-2.5">
            <span
              className="size-2 rounded-full"
              style={{ backgroundColor: event.accentColor }}
              aria-hidden="true"
            />
            <span className="font-mono text-[11.5px] font-semibold tracking-[0.12em] text-[#7a7265] uppercase dark:text-[#9e9587]">
              {event.season} · {details?.sessionTitle ? event.name : event.type}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <h1 className="font-serif text-[28px] font-bold leading-[1.16] tracking-[-0.015em] text-[#1e1c19] sm:text-[36px] lg:text-[42px] dark:text-[#f3ede0]">
              {event.name}
            </h1>

            {details?.sessionTitle && (
              <h2 className="mt-4 border-l-2 pl-3" style={{ borderColor: event.accentColor }}>
                <span className="block font-mono text-xs font-semibold tracking-widest text-[#665f54] dark:text-[#b7aea0]">
                  {event.type}
                </span>
                <span className="mt-1 block text-xl font-semibold leading-tight text-[#1e1c19] sm:text-2xl dark:text-[#f3ede0]">
                  {details.sessionTitle}
                </span>
              </h2>
            )}

            {actions.length > 0 ? (
              <div className="mt-4 flex flex-wrap gap-2.5 lg:hidden">
                {actions.map((action) => (
                  <a
                    key={action.href}
                    href={action.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-[4px] bg-[#1e1c19] px-4 py-2.5 text-[11.5px] font-semibold tracking-[0.12em] text-[#f6f0e4] uppercase transition-colors hover:bg-[#312d28] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4285f4] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f6f0e4] dark:bg-[#f3ede0] dark:text-[#131210] dark:hover:bg-[#e3dac7] dark:focus-visible:ring-offset-[#131210]"
                  >
                    <span>{action.label}</span>
                    <ArrowUpRight className="size-4" />
                  </a>
                ))}
              </div>
            ) : null}

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {metaCards.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-start gap-3 rounded-[6px] border border-[#dcd4c3] bg-[#f9f5ec] px-4 py-3.5 dark:border-[#2e2a24] dark:bg-[#1b1916]"
                  >
                    <span
                      className="mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-[4px] border border-[#e3dccb] bg-[#f3ecde] text-[#1e1c19] dark:border-[#36312a] dark:bg-[#24211c] dark:text-[#f3ede0]"
                      aria-hidden="true"
                    >
                      <Icon className="size-3.5" />
                    </span>
                    <div className="min-w-0">
                      <div className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#7a7265] uppercase dark:text-[#9e9587]">
                        {item.label}
                      </div>
                      <div className="mt-0.5 text-[13.5px] font-semibold leading-snug text-[#1e1c19] dark:text-[#f3ede0]">
                        {item.value}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <section className="mt-8 border-t border-[#dfd7c7] pt-7 dark:border-[#2a2620]">
              <div className="mb-3 flex items-center gap-2">
                <span
                  className="size-1.5 rounded-full"
                  style={{ backgroundColor: event.accentColor }}
                  aria-hidden="true"
                />
                <h2 className="font-mono text-[11.5px] font-semibold tracking-[0.14em] text-[#7a7265] uppercase dark:text-[#9e9587]">
                  {details?.sessionTitle ? "About the Session" : "About the Event"}
                </h2>
              </div>

              <div className="space-y-4 text-[15px] leading-[1.8] text-[#453f37] sm:text-[15.5px] dark:text-[#cfc7b8]">
                {paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>

            {actions.length > 0 ? (
              <div className="mt-8 hidden flex-wrap gap-3 lg:flex">
                {actions.map((action) => (
                  <a
                    key={action.href}
                    href={action.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-[4px] bg-[#1e1c19] px-5 py-3 text-[12px] font-semibold tracking-[0.12em] text-[#f6f0e4] uppercase transition-colors hover:bg-[#312d28] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4285f4] focus-visible:ring-offset-2 focus-visible:ring-offset-[#f6f0e4] dark:bg-[#f3ede0] dark:text-[#131210] dark:hover:bg-[#e3dac7] dark:focus-visible:ring-offset-[#131210]"
                  >
                    <span>{action.label}</span>
                    <ArrowUpRight className="size-4" />
                  </a>
                ))}
              </div>
            ) : null}
          </div>

          <div className="hidden lg:col-span-5 lg:block">
            <div className="overflow-hidden rounded-[6px] border border-[#dcd4c3] bg-[#f9f5ec] p-2.5 shadow-[0_14px_34px_rgba(38,30,18,0.08)] dark:border-[#2e2a24] dark:bg-[#1b1916] dark:shadow-[0_16px_38px_rgba(0,0,0,0.45)]">
              <div
                className="mb-2.5 h-[3px] w-full rounded-full"
                style={{ backgroundColor: event.accentColor }}
                aria-hidden="true"
              />
              <div className="overflow-hidden rounded-[4px] bg-[#ede5d4]/55 dark:bg-[#131210]">
                <img
                  src={event.image}
                  alt={`${event.name} — GDG HBTU`}
                  fetchPriority="high"
                  decoding="async"
                  className="mx-auto max-h-[460px] w-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
