import { Suspense } from "react";
import type { Metadata } from "next";
import { TeamArchiveView } from "@/components/gdg/team-archive-view";

export const metadata: Metadata = {
  title: "Past Teams Archive | GDG HBTU - Kanpur",
  description:
    "Explore former core team members and leads of Google Developer Group on Campus, HBTU Kanpur.",
};

export default function TeamArchivePage() {
  return (
    <Suspense fallback={<p className="p-10">Loading team archive…</p>}>
      <TeamArchiveView />
    </Suspense>
  );
}
