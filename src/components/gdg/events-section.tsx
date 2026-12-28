import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  AccordionGallery,
  type AccordionGalleryItem,
} from "@/components/ui/accordion-gallery";
import { GDG_EVENTS, getEventHref } from "@/lib/events";

const FEATURED_EVENTS: readonly AccordionGalleryItem[] = GDG_EVENTS.filter(
  (event) => ["Coming soon", "2027", "2026"].includes(event.season)
).map((event) => ({
  id: event.slug,
  image: event.image,
  poster: "poster" in event && event.poster,
  label: event.name,
  subtitle: event.type,
  meta: event.date.split(" · ")[0],
  description: event.about,
  href: getEventHref(event.slug),
  registerHref: "registration" in event && event.registration === "both" ? event.link : undefined,
  accentColor: event.accentColor,
  alt: `${event.name} — GDG HBTU`,
}));

export function EventsSection() {
  return (
    <section
      id="events"
      aria-labelledby="events-heading"
      className="mx-auto max-w-[1360px] scroll-mt-20 border-b border-[#dfd7c7] px-6 py-16 sm:px-10 lg:px-14 lg:py-24 dark:border-[#2a2620]"
    >
      <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <div className="mb-2 flex items-center gap-2.5">
            <span
              className="size-2 rounded-full bg-[#ea4335]"
              aria-hidden="true"
            />
            <span className="font-mono text-[12px] font-semibold tracking-[0.14em] text-[#7a7265] uppercase dark:text-[#9e9587]">
              02 / EVENTS
            </span>
          </div>
          <h2
            id="events-heading"
            className="text-[26px] font-bold tracking-[-0.01em] text-[#1e1c19] sm:text-[32px] dark:text-[#f3ede0]"
          >
            Workshops, Hackathons &amp; Talks
          </h2>
        </div>

        <Link
          href="/events"
          className="inline-flex w-fit items-center gap-1.5 rounded-[2px] border border-[#dcd4c3] bg-[#f9f5ec] px-4 py-2 text-[11.5px] font-semibold tracking-[0.1em] text-[#1e1c19] uppercase transition-colors hover:bg-[#ede5d4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4285f4] dark:border-[#332e27] dark:bg-[#1b1916] dark:text-[#f3ede0] dark:hover:bg-[#26221d]"
        >
          <span>Browse All Events</span>
          <ArrowUpRight className="size-3.5" />
        </Link>
      </div>

      <AccordionGallery
        items={FEATURED_EVENTS}
        defaultIndex={0}
        grayscale={true}
        trigger="hover"
      />
    </section>
  );
}
