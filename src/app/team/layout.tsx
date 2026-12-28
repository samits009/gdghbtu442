import type { Metadata } from "next";
import { SiteShell } from "@/components/gdg/site-shell";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/gdg/site-footer";

export const metadata: Metadata = {
  title: "Team | GDG HBTU - Kanpur",
  description:
    "Meet the organizers, developers, and creators behind Google Developer Group on Campus, HBTU Kanpur.",
};

export default function TeamLayout({ children }: { children: ReactNode }) {
  return (
    <SiteShell>
      <div className="drafting-grid min-h-[70vh] w-full border-b border-[#dfd7c7] bg-[#f6f0e4] dark:border-[#2a2620] dark:bg-[#131210]">
        {children}
      </div>
      <SiteFooter />
    </SiteShell>
  );
}
