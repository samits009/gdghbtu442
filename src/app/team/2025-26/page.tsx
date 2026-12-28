import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { CORE_TEAM_2025_26, TEAM_ANNOUNCEMENT } from "@/lib/team-2025-26";

export const metadata = {
  title: "Core Team 2025–26 | GDG HBTU - Kanpur",
  description: "Meet the eight students who led GDG on Campus at HBTU Kanpur in 2025–26.",
};

export default function PreviousTeamPage() {
  return (
    <section className="mx-auto max-w-[1360px] px-6 py-14 text-[#1e1c19] sm:px-10 lg:px-14 lg:py-20 dark:text-[#f3ede0]">
      <Link href="/team" className="inline-flex items-center gap-2 text-sm font-semibold hover:underline">
        <ArrowLeft className="size-4" /> Current Team
      </Link>
      <div className="mb-10 mt-6 flex flex-wrap items-end justify-between gap-4 border-b border-[#dfd7c7] pb-8 dark:border-[#332e27]">
        <div>
          <p className="flex items-center gap-2 font-mono text-xs tracking-widest uppercase">
            <span className="size-2 rounded-full bg-[#fbbc05]" />
            GDG HBTU · Team Archive
          </p>
          <h1 className="mt-2 font-serif text-[32px] font-bold tracking-tight sm:text-[42px]">
            Core Team 2025–26
          </h1>
        </div>
        <a href={TEAM_ANNOUNCEMENT} target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-current px-4 py-2 text-sm font-semibold hover:underline">
          View Instagram post <ArrowUpRight className="size-4" />
        </a>
      </div>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {CORE_TEAM_2025_26.map(({ name, role, branch, image, slide, linkedinHref }) => (
          <li key={name} className="flex flex-col overflow-hidden rounded-xl border border-[#dcd4c3] bg-[#f9f5ec] dark:border-[#332e27] dark:bg-[#1b1916]">
            <a href={`${TEAM_ANNOUNCEMENT}?img_index=${slide}`} target="_blank" rel="noopener noreferrer"
              className="group block p-2 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500">
              <Image src={image} width={1440} height={1533} alt=""
                className="w-full rounded-lg" />
              <div className="px-3 py-4">
                <h2 className="flex items-center justify-between gap-2 text-lg font-bold group-hover:underline">
                  {name} <ArrowUpRight className="size-4 shrink-0" />
                </h2>
                <p className="mt-1 text-sm">{role}</p>
                <p className="mt-3 font-mono text-xs uppercase tracking-wider text-[#645e55] dark:text-[#b7aea0]">
                  3rd year · {branch}
                </p>
              </div>
            </a>
            <a
              href={linkedinHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${name} on LinkedIn`}
              className="mx-5 mt-auto mb-4 inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-current text-sm font-semibold text-[#0a66c2] hover:underline dark:text-[#93c5fd]"
            >
              LinkedIn <ArrowUpRight className="size-4" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
