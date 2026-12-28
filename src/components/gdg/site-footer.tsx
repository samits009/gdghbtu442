import { SOCIALS } from "@/lib/socials";
import Link from "next/link";
import { GdgLogo } from "@/components/gdg/gdg-logo";

type FooterLink =
  | { readonly label: string; readonly href: string; readonly external: true }
  | { readonly label: string; readonly href: string; readonly external?: false };

type FooterColumn = {
  readonly title: string;
  readonly barColor: string;
  readonly links: readonly FooterLink[];
};

const FOOTER_COLUMNS = [
  {
    title: "About",
    barColor: "#fbbc05",
    links: [
      { label: "About Us", href: "/#about" },
      { label: "HBTU", href: "https://hbtu.ac.in/", external: true },
    ],
  },
  {
    title: "Events",
    barColor: "#34a853",
    links: [
      { label: "All Events", href: "/events" },
      { label: "Media Gallery", href: "/media" },
    ],
  },
  {
    title: "Team",
    barColor: "#ea4335",
    links: [
      { label: "Our Team", href: "/team" },
      { label: "Team 2025–26", href: "/team/2025-26" },
    ],
  },
  {
    title: "Contact",
    barColor: "#4285f4",
    links: SOCIALS.map(({ label, href }) => ({ label, href, external: true as const })),
  },
] as const satisfies readonly FooterColumn[];

export function SiteFooter() {
  return (
    <footer
      id="contact"
      className="drafting-grid w-full bg-[#f6f0e4] text-[#1e1c19] dark:bg-[#131210] dark:text-[#f3ede0]"
    >
      <div className="mx-auto max-w-[1360px] px-6 pb-10 pt-16 sm:px-10 lg:px-14 lg:pt-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-5 lg:col-span-5">
            <GdgLogo />
            <p className="max-w-[38ch] text-[14.5px] leading-[1.7] text-[#3c362e] dark:text-[#b7aea0]">
              GDG On Campus HBTU is a student-led community that empowers
              students to learn, share knowledge, and build projects using
              Google technologies.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-7">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.title}>
                <h3 className="text-[15px] font-bold text-[#1e1c19] dark:text-[#f3ede0]">
                  {column.title}
                </h3>
                <span
                  className="mt-2 mb-4 block h-[3px] w-10 rounded-full"
                  style={{ backgroundColor: column.barColor }}
                  aria-hidden="true"
                />
                <ul className="space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      {"external" in link && link.external ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noreferrer"
                          className="rounded-xs text-[13.5px] font-medium text-[#5c554b] transition-colors hover:text-[#1e1c19] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4285f4] dark:text-[#9e9587] dark:hover:text-[#f3ede0]"
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          className="rounded-xs text-[13.5px] font-medium text-[#5c554b] transition-colors hover:text-[#1e1c19] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4285f4] dark:text-[#9e9587] dark:hover:text-[#f3ede0]"
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 border-t border-[#dcd4c3] pt-7 dark:border-[#2a2620]">
          <p className="text-[12.5px] tracking-[0.02em] text-[#665f54] dark:text-[#9e9587]">
            Google Developer Groups On Campus &bull; Harcourt Butler Technical
            University, Kanpur
          </p>
        </div>
      </div>
    </footer>
  );
}
