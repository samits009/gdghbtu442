"use client";

import Link from "next/link";
import ProfileCard from "@/components/ProfileCard";
import { useTheme } from "@/components/gdg/theme-provider";
import { type TeamCategoryId } from "@/lib/site-data";
import { useLiveTeam } from "@/lib/live-data";
import { cn } from "@/lib/utils";

function extractHandle(url: string): string {
  const match = /linkedin\.com\/in\/([^/?#]+)/i.exec(url);
  return match?.[1] ?? "gdghbtu";
}

export function TeamPageView({ group }: { group: TeamCategoryId }) {
  const { isDark } = useTheme();
  const categories = useLiveTeam();
  const active = categories.find((category) => category.id === group);
  if (!active) return null;

  return (
    <section className="mx-auto max-w-[1360px] px-6 py-14 sm:px-10 lg:px-14 lg:py-20">
      <div className="mb-10 border-b border-[#dfd7c7] pb-8 dark:border-[#2a2620]">
        <div className="mb-2 flex items-center gap-2.5">
          <span
            className="size-2 rounded-full bg-[#fbbc05]"
            aria-hidden="true"
          />
          <span className="font-mono text-[12px] font-semibold tracking-[0.14em] text-[#7a7265] uppercase dark:text-[#9e9587]">
            GDG HBTU · PEOPLE
          </span>
        </div>
        <h1 className="font-serif text-[32px] font-bold tracking-[-0.015em] text-[#1e1c19] sm:text-[42px] dark:text-[#f3ede0]">
          Meet the Team
        </h1>
        <p className="mt-2 max-w-[56ch] text-[15px] leading-relaxed text-[#5c554b] dark:text-[#b7aea0]">
          The student organizers, developers, and creators driving Google
          Developer Group on Campus at HBTU Kanpur.
        </p>

        <nav
          aria-label="Team groups"
          className="mt-6 flex flex-wrap items-center gap-2.5"
        >
          {categories.map((category) => {
            const isSelected = group === category.id;
            return (
              <Link
                key={category.id}
                href={category.href}
                aria-current={isSelected ? "page" : undefined}
                className={cn(
                  "rounded-full border px-4 py-2 text-[13px] font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4285f4]",
                  isSelected
                    ? "border-[#4285f4] bg-[#4285f4] text-[#faf7f0] shadow-[0_4px_12px_rgba(66,133,244,0.22)]"
                    : "border-[#d6cdbb] bg-[#f9f5ec] text-[#4a443c] hover:border-[#b8ae9c] hover:bg-[#efe8d8] hover:text-[#1e1c19] dark:border-[#332e27] dark:bg-[#1b1916] dark:text-[#b7aea0] dark:hover:border-[#494238] dark:hover:bg-[#24211c] dark:hover:text-[#f3ede0]"
                )}
              >
                {category.label} ({category.members.length})
              </Link>
            );
          })}
          <Link
            href="/team/archive"
            className="rounded-full border border-[#d6cdbb] bg-[#f9f5ec] px-4 py-2 text-[13px] font-semibold text-[#1e1c19] transition-colors hover:border-[#b8ae9c] hover:bg-[#efe8d8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4285f4] sm:ml-auto dark:border-[#332e27] dark:bg-[#1b1916] dark:text-[#f3ede0] dark:hover:border-[#494238] dark:hover:bg-[#24211c]"
          >
            Past Teams →
          </Link>
        </nav>
      </div>

      <div className="grid grid-cols-1 justify-items-center gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {active.members.map((member) => (
          <div key={member.id} className="w-full max-w-[300px]">
            <ProfileCard
              name={member.name}
              title={member.subtitle}
              handle={extractHandle(member.linkedinHref)}
              status={active.label}
              statusColor={member.accentColor}
              avatarUrl={member.image}
              miniAvatarUrl={member.image}
              contactText="LinkedIn"
              showUserInfo={true}
              theme={isDark ? "dark" : "light"}
              backdropColor={isDark ? "#1b1916" : "#efe8d8"}
              radius={14}
              holo={0.45}
              glare={0.35}
              enableTilt={true}
              tiltStrength={10}
              onContactClick={() => {
                window.open(member.linkedinHref, "_blank", "noopener,noreferrer");
              }}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
