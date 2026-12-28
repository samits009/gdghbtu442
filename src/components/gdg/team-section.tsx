"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, User } from "lucide-react";
import { TEAM_CATEGORIES, type TeamCategoryId } from "@/lib/site-data";
import { cn } from "@/lib/utils";

function LinkedInIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
    </svg>
  );
}

export function TeamSection() {
  const [activeCategoryId, setActiveCategoryId] =
    useState<TeamCategoryId>("members");

  const activeCategory =
    TEAM_CATEGORIES.find((category) => category.id === activeCategoryId) ??
    TEAM_CATEGORIES[0];

  return (
    <section
      id="team"
      aria-labelledby="team-heading"
      className="relative isolate mx-auto max-w-[1360px] scroll-mt-20 border-b border-[#dfd7c7] px-6 py-16 sm:px-10 lg:px-14 lg:py-24 dark:border-[#2a2620]"
    >
      <div className="relative mb-7 flex flex-col justify-between gap-4 pb-[min(23vw,310px)] sm:flex-row sm:items-end">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-6 -top-16 bottom-0 -z-10 bg-[url('/images/team-background.jpg')] bg-size-[100%_auto] bg-bottom bg-no-repeat opacity-35 [mask-image:linear-gradient(to_top,transparent,black_18%,black_40%,transparent_92%)] sm:-inset-x-10 lg:-inset-x-14 lg:-top-24 dark:opacity-25"
        />
        <div>
          <div className="mb-2 flex items-center gap-2.5">
            <span
              className="size-2 rounded-full bg-[#fbbc05]"
              aria-hidden="true"
            />
            <span className="font-mono text-[12px] font-semibold tracking-[0.14em] text-[#7a7265] uppercase dark:text-[#9e9587]">
              03 / TEAM
            </span>
          </div>
          <h2
            id="team-heading"
            className="text-[28px] font-bold tracking-[-0.015em] text-[#1e1c19] sm:text-[34px] dark:text-[#f3ede0]"
          >
            Meet the Team
          </h2>
        </div>

        <Link
          href={activeCategory.href}
          className="inline-flex w-fit items-center gap-1.5 rounded-[2px] border border-[#dcd4c3] bg-[#f9f5ec] px-4 py-2 text-[11.5px] font-semibold tracking-[0.1em] text-[#1e1c19] uppercase transition-colors hover:bg-[#ede5d4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4285f4] dark:border-[#332e27] dark:bg-[#1b1916] dark:text-[#f3ede0] dark:hover:bg-[#26221d]"
        >
          <span>View {activeCategory.label}</span>
          <ArrowUpRight className="size-3.5" />
        </Link>
      </div>

      <div
        role="tablist"
        aria-label="Team categories"
        className="mb-8 flex flex-wrap items-center gap-2.5"
      >
        {TEAM_CATEGORIES.map((category) => {
          const isSelected = category.id === activeCategoryId;
          return (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveCategoryId(category.id)}
              className={cn(
                "rounded-full border px-4 py-2 text-[13px] font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4285f4] focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                isSelected
                  ? "border-[#4285f4] bg-[#4285f4] text-[#faf7f0] shadow-[0_4px_12px_rgba(66,133,244,0.22)]"
                  : "border-[#d6cdbb] bg-[#f9f5ec] text-[#4a443c] hover:border-[#b8ae9c] hover:bg-[#efe8d8] hover:text-[#1e1c19] dark:border-[#332e27] dark:bg-[#1b1916] dark:text-[#b7aea0] dark:hover:border-[#494238] dark:hover:bg-[#24211c] dark:hover:text-[#f3ede0]"
              )}
            >
              {category.label} ({category.members.length})
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        aria-label={activeCategory.label}
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {activeCategory.members.map((member) => {
          const image = "image" in member ? member.image : undefined;
          return (
            <div
              key={member.id}
              className="group flex items-center justify-between gap-4 rounded-[8px] border border-[#dcd4c3] bg-[#f9f5ec]/95 px-5 py-4 transition-all duration-150 hover:border-[#bfb5a2] hover:bg-[#fcf9f2] hover:shadow-[0_6px_18px_rgba(40,32,18,0.06)] dark:border-[#2e2a24] dark:bg-[#1b1916]/95 dark:hover:border-[#443d34] dark:hover:bg-[#221f1b] dark:hover:shadow-[0_8px_22px_rgba(0,0,0,0.35)]"
            >
              <div className="flex min-w-0 items-center gap-4">
                <div className="relative size-13 shrink-0">
                  <div
                    className="flex size-full items-center justify-center overflow-hidden rounded-full border border-[#d6cdbb] bg-[#eee6d5] text-[#665f54] dark:border-[#38322a] dark:bg-[#25221d] dark:text-[#9e9587]"
                    aria-hidden={!image}
                  >
                    {image ? (
                      <Image
                        src={image}
                        alt={member.name}
                        width={52}
                        height={52}
                        className="size-full object-cover object-top"
                      />
                    ) : (
                      <User className="size-5 opacity-75" />
                    )}
                  </div>
                  <span
                    className="absolute bottom-0 right-0 size-2.5 rounded-full border-2 border-[#f9f5ec] dark:border-[#1b1916]"
                    style={{ backgroundColor: member.accentColor }}
                    aria-hidden="true"
                  />
                </div>

                <div className="min-w-0">
                  <h3 className="truncate text-[15px] font-semibold text-[#1e1c19] dark:text-[#f3ede0]">
                    {member.name}
                  </h3>
                  <p className="mt-0.5 truncate text-[12.5px] font-medium text-[#665f54] dark:text-[#9e9587]">
                    {member.subtitle}
                  </p>
                </div>
              </div>

              <a
                href={member.linkedinHref}
                target="_blank"
                rel="noreferrer"
                aria-label={`${member.name} LinkedIn profile`}
                className="inline-flex size-8 shrink-0 items-center justify-center rounded-[4px] bg-[#0a66c2] text-white transition-transform duration-150 hover:scale-105 hover:bg-[#08529c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4285f4]"
              >
                <LinkedInIcon />
              </a>
            </div>
          );
        })}
      </div>
    </section>
  );
}
