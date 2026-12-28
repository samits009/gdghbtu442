"use client";

import { Fragment } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { useSidebar } from "@/components/ui/sidebar";
import { GdgLogo } from "@/components/gdg/gdg-logo";
import { SocialLinks } from "@/components/gdg/social-links";
import { ThemeToggle } from "@/components/gdg/theme-toggle";
import { NAV_ITEMS } from "@/lib/navigation";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const { toggleSidebar, openMobile } = useSidebar();
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#dfd7c7] bg-[#f6f0e4]/95 backdrop-blur-xs dark:border-[#2a2620] dark:bg-[#131210]/92">
      <div className="mx-auto flex h-16 w-full items-center justify-between px-7 sm:px-12 lg:h-[74px] lg:px-[84px]">
        <GdgLogo />

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-2 md:flex min-[850px]:gap-4 lg:gap-5"
        >
          {NAV_ITEMS.map((item, index) => {
            const isActive =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Fragment key={item.id}>
                {index > 0 ? (
                  <span
                    className="select-none text-[10px] text-[#b8ae9c] dark:text-[#4d463c]"
                    aria-hidden="true"
                  >
                    •
                  </span>
                ) : null}
                <Link
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "rounded-xs px-1 py-0.5 text-[12px] font-medium tracking-[0.11em] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4285f4]",
                    isActive
                      ? "font-semibold text-[#4285f4]"
                      : "text-[#2a2723] hover:text-[#4285f4] dark:text-[#e5ded0] dark:hover:text-[#6ea3ff]"
                  )}
                >
                  {item.label}
                </Link>
              </Fragment>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <ThemeToggle />
          <SocialLinks compact />
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={toggleSidebar}
            aria-label="Open navigation menu"
            aria-expanded={openMobile}
            className="inline-flex size-10 items-center justify-center rounded-[2px] border border-[#d6cdbb] bg-[#f9f5ec] text-[#1e1c19] transition-colors hover:bg-[#ede5d4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4285f4] dark:border-[#332e27] dark:bg-[#1b1916] dark:text-[#f3ede0] dark:hover:bg-[#26221d]"
          >
            <Menu className="size-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
