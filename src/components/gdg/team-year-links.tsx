import Link from "next/link";
import type { PastTeamCohort } from "@/lib/team-archive";
import { cn } from "@/lib/utils";

export function TeamYearLinks({
  cohorts,
  selected,
}: {
  cohorts: readonly PastTeamCohort[];
  selected?: string;
}) {
  return (
    <>
      {cohorts.map(({ cohort }) => (
        <Link
          key={cohort}
          href={{ pathname: "/team/archive", query: { year: cohort } }}
          aria-current={selected === cohort ? "page" : undefined}
          className={cn(
            "rounded-full border px-4 py-2 text-[13px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4285f4]",
            selected === cohort
              ? "border-[#1967d2] bg-[#1967d2] text-white"
              : "border-[#d6cdbb] bg-[#f9f5ec] text-[#4a443c] hover:bg-[#efe8d8] dark:border-[#332e27] dark:bg-[#1b1916] dark:text-[#b7aea0] dark:hover:bg-[#24211c]"
          )}
        >
          {cohort.replace("-", "–")} Team
        </Link>
      ))}
    </>
  );
}
