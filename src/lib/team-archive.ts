export type PastTeamMember = {
  readonly id: string;
  readonly cohort: string;
  readonly name: string;
  readonly role: string;
  readonly branch: string;
  readonly image: string;
  readonly linkedinHref: string;
  readonly slide?: number;
  readonly announcementUrl?: string;
  readonly accentColor: string;
};

export type PastTeamCohort = {
  readonly cohort: string;
  readonly announcementUrl?: string;
  readonly members: readonly PastTeamMember[];
};

const ANNOUNCEMENT_2025_26 = "https://www.instagram.com/p/DOLuGp2Ewn0/";

export const PAST_TEAM_COHORTS = [
  {
    cohort: "2025-26",
    announcementUrl: ANNOUNCEMENT_2025_26,
    members: [
      {
        id: "archive-2025-26-prateek-srivastava",
        cohort: "2025-26",
        name: "Prateek Srivastava",
        role: "GDG Lead",
        branch: "ET",
        image: "/api/assets/team/archive/2025-26/prateek-srivastava.webp",
        linkedinHref: "https://www.linkedin.com/in/prateekxai/",
        slide: 1,
        announcementUrl: ANNOUNCEMENT_2025_26,
        accentColor: "#4285f4",
      },
      {
        id: "archive-2025-26-lakshya-baranwal",
        cohort: "2025-26",
        name: "Lakshya Baranwal",
        role: "Competitive Programming & AI/ML Lead",
        branch: "IT",
        image: "/api/assets/team/archive/2025-26/lakshya-baranwal.webp",
        linkedinHref: "https://www.linkedin.com/in/lakshya-baranwal/",
        slide: 2,
        announcementUrl: ANNOUNCEMENT_2025_26,
        accentColor: "#ea4335",
      },
      {
        id: "archive-2025-26-madhav-bansal",
        cohort: "2025-26",
        name: "Madhav Bansal",
        role: "Web Lead",
        branch: "IT",
        image: "/api/assets/team/archive/2025-26/madhav-bansal.webp",
        linkedinHref: "https://www.linkedin.com/in/madhav-bansal-44a1522bb/",
        slide: 3,
        announcementUrl: ANNOUNCEMENT_2025_26,
        accentColor: "#fbbc05",
      },
      {
        id: "archive-2025-26-kedar-dixit",
        cohort: "2025-26",
        name: "Kedar Dixit",
        role: "Cyber Security & Embedded Systems Lead",
        branch: "IT",
        image: "/api/assets/team/archive/2025-26/kedar-dixit.webp",
        linkedinHref: "https://www.linkedin.com/in/kedar-dixit-26b296334/",
        slide: 4,
        announcementUrl: ANNOUNCEMENT_2025_26,
        accentColor: "#34a853",
      },
      {
        id: "archive-2025-26-akshat-awasthi",
        cohort: "2025-26",
        name: "Akshat Awasthi",
        role: "Competitive Programming Lead",
        branch: "CSE",
        image: "/api/assets/team/archive/2025-26/akshat-awasthi.webp",
        linkedinHref: "https://www.linkedin.com/in/awasthi-akshat/",
        slide: 5,
        announcementUrl: ANNOUNCEMENT_2025_26,
        accentColor: "#4285f4",
      },
      {
        id: "archive-2025-26-harsh-agarwal",
        cohort: "2025-26",
        name: "Harsh Agarwal",
        role: "Android Lead",
        branch: "IT",
        image: "/api/assets/team/archive/2025-26/harsh-agrawal.webp",
        linkedinHref: "https://www.linkedin.com/in/harsh-agrawal-47b460284/",
        slide: 6,
        announcementUrl: ANNOUNCEMENT_2025_26,
        accentColor: "#ea4335",
      },
      {
        id: "archive-2025-26-naimish-kumar-pal",
        cohort: "2025-26",
        name: "Naimish Kumar Pal",
        role: "PR & Marketing",
        branch: "EE",
        image: "/api/assets/team/archive/2025-26/naimish-kumar-pal.webp",
        linkedinHref: "https://www.linkedin.com/in/naimish-hbtu/",
        slide: 7,
        announcementUrl: ANNOUNCEMENT_2025_26,
        accentColor: "#fbbc05",
      },
      {
        id: "archive-2025-26-dushyant-singh",
        cohort: "2025-26",
        name: "Dushyant Singh",
        role: "Event Management",
        branch: "EE",
        image: "/api/assets/team/archive/2025-26/dushyant-singh.webp",
        linkedinHref: "https://www.linkedin.com/in/dushyant-singh-kushwaha/",
        slide: 8,
        announcementUrl: ANNOUNCEMENT_2025_26,
        accentColor: "#34a853",
      },
    ],
  },
] as const satisfies readonly PastTeamCohort[];
