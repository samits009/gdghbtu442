export {
  GDG_EVENTS,
  getEventBySlug,
  getEventHref,
  type EventDetail,
  type EventSeason,
  type GdgEvent,
} from "@/lib/events";

export type MediaCarouselItem = {
  readonly src: string;
  readonly alt: string;
  readonly title: string;
  readonly subtitle: string;
};

export const MEDIA_ITEMS = [
  {
    src: "/images/media/19.jpeg",
    alt: "GDG HBTU team members in matching hoodies in front of the auditorium stage",
    title: "The GDG HBTU Team",
    subtitle: "DevFest Kanpur 2026",
  },
  {
    src: "/images/media/20.jpeg",
    alt: "Two organisers watching a talk together from the auditorium aisle",
    title: "Behind the Scenes",
    subtitle: "DevFest Kanpur 2026",
  },
  {
    src: "/images/media/22.jpeg",
    alt: "Five participants posing in front of the KodeKalesh banner, with an inset of their event ticket",
    title: "Hackathon Team",
    subtitle: "KodeKalesh 2025",
  },
  {
    src: "/images/media/21.jpeg",
    alt: "A speaker sharing three takeaways about reviewing AI-generated code",
    title: "Session Takeaways",
    subtitle: "DevFest Kanpur 2026",
  },
  {
    src: "/images/media/23.jpeg",
    alt: "A GDG HBTU organiser and the audience watching a presentation on predictable failures",
    title: "From the Audience",
    subtitle: "DevFest Kanpur 2026",
  },
  {
    src: "/images/media/1.webp",
    alt: "GDG HBTU auditorium session",
    title: "Campus Session",
    subtitle: "HBTU Kanpur",
  },
  {
    src: "/images/media/2.webp",
    alt: "GDG HBTU KodeKlash group photo",
    title: "Hackathon Cohort",
    subtitle: "KodeKlash'25",
  },
  {
    src: "/images/media/3.webp",
    alt: "KodeKlash event passes",
    title: "Event Passes",
    subtitle: "Community Edition",
  },
  {
    src: "/images/media/4.webp",
    alt: "Students attending GDG HBTU tech session",
    title: "Tech Session",
    subtitle: "Peer Learning",
  },
  {
    src: "/images/media/5.webp",
    alt: "GDG HBTU hands-on workshop",
    title: "Hands-on Workshop",
    subtitle: "Campus Lab",
  },
  {
    src: "/images/media/6.webp",
    alt: "GDG HBTU speaker session",
    title: "Speaker Talk",
    subtitle: "Knowledge Sharing",
  },
  {
    src: "/images/media/7.webp",
    alt: "GDG HBTU collaborative study jam",
    title: "Study Jam",
    subtitle: "Builder Track",
  },
  {
    src: "/images/media/8.webp",
    alt: "GDG HBTU community showcase",
    title: "Community Showcase",
    subtitle: "Student Projects",
  },
  {
    src: "/images/media/9.webp",
    alt: "GDG HBTU team and attendees",
    title: "GDG HBTU Family",
    subtitle: "Harcourt Butler Technical University",
  },
  {
    src: "/images/media/10.webp",
    alt: "GDG HBTU campus event highlight 10",
    title: "Campus Highlights",
    subtitle: "GDG On Campus · HBTU",
  },
  {
    src: "/images/media/11.webp",
    alt: "GDG HBTU campus event highlight 11",
    title: "Community Energy",
    subtitle: "GDG On Campus · HBTU",
  },
  {
    src: "/images/media/12.webp",
    alt: "GDG HBTU campus event highlight 12",
    title: "Developer Gathering",
    subtitle: "HBTU Kanpur",
  },
  {
    src: "/images/media/13.webp",
    alt: "GDG HBTU campus event highlight 13",
    title: "Session Moments",
    subtitle: "HBTU Kanpur",
  },
  {
    src: "/images/media/14.webp",
    alt: "GDG HBTU campus event highlight 14",
    title: "Event Floor",
    subtitle: "GDG HBTU",
  },
  {
    src: "/images/media/15.webp",
    alt: "GDG HBTU campus event highlight 15",
    title: "Hands-on Learning",
    subtitle: "GDG HBTU",
  },
  {
    src: "/images/media/16.webp",
    alt: "GDG HBTU campus event highlight 16",
    title: "Behind the Scenes",
    subtitle: "GDG HBTU",
  },
  {
    src: "/images/media/17.webp",
    alt: "GDG HBTU campus event highlight 17",
    title: "Peer Collaboration",
    subtitle: "GDG HBTU",
  },
  {
    src: "/images/media/18.webp",
    alt: "GDG HBTU campus event highlight 18",
    title: "Campus Memories",
    subtitle: "GDG On Campus · HBTU",
  },
] as const satisfies readonly MediaCarouselItem[];

export type TeamCategoryId = "leads" | "members" | "design";

export type TeamMember = {
  readonly id: string;
  readonly name: string;
  readonly subtitle: string;
  readonly initials: string;
  readonly accentColor: string;
  readonly linkedinHref: string;
  readonly image?: string;
};

export type TeamCategory = {
  readonly id: TeamCategoryId;
  readonly href: string;
  readonly label: string;
  readonly members: readonly TeamMember[];
};

export const TEAM_CATEGORIES = [
  {
    id: "leads",
    href: "/team",
    label: "Leads",
    members: [
      {
        id: "lead-prakhar-dixit",
        name: "Prakhar Dixit",
        subtitle: "Organizer & UI/UX Lead",
        initials: "PD",
        accentColor: "#4285f4",
        linkedinHref: "https://www.linkedin.com/in/prakhar429dixit/",
        image: "/images/team/prakhar-dixit.webp",
      },
      {
        id: "lead-naman-rajput",
        name: "Naman Rajput",
        subtitle: "Organizer & AI/ML Lead",
        initials: "NR",
        accentColor: "#ea4335",
        linkedinHref: "https://www.linkedin.com/in/naman-r-a44b78317/",
        image: "/images/team/naman-rajput.webp",
      },
      {
        id: "lead-avanshika-sahu",
        name: "Avanshika Sahu",
        subtitle: "Organizer & PR Lead",
        initials: "AS",
        accentColor: "#fbbc05",
        linkedinHref: "https://www.linkedin.com/in/avanshika-sahu-722971343/",
        image: "/images/team/avanshika-sahu.webp",
      },
      {
        id: "lead-ansh-swaroop",
        name: "Ansh Swaroop",
        subtitle: "CP & DSA Lead",
        initials: "AS",
        accentColor: "#34a853",
        linkedinHref: "https://www.linkedin.com/in/ansh-swaroop/",
        image: "/images/team/ansh-swaroop.webp",
      },
      {
        id: "lead-shivashish-mehrotra",
        name: "Shivashish Mehrotra",
        subtitle: "Web Development Lead",
        initials: "SM",
        accentColor: "#4285f4",
        linkedinHref: "https://www.linkedin.com/in/shivashish-mehrotra/",
        image: "/images/team/shivashish-mehrotra.webp",
      },
      {
        id: "lead-aditya-kumar-singh",
        name: "Aditya Kumar Singh",
        subtitle: "DevOps & Backend Lead",
        initials: "AK",
        accentColor: "#ea4335",
        linkedinHref: "https://www.linkedin.com/in/adit123kumar/",
        image: "/images/team/aditya-kumar-singh.webp",
      },
      {
        id: "lead-himanshu-mishra",
        name: "Himanshu Mishra",
        subtitle: "Event Management Lead",
        initials: "HM",
        accentColor: "#fbbc05",
        linkedinHref: "https://www.linkedin.com/in/himanshu-mishra-8891b8252/",
        image: "/images/team/himanshu-mishra.webp",
      },
      {
        id: "lead-shikha-mishra",
        name: "Shikha Mishra",
        subtitle: "Social Media Head",
        initials: "SM",
        accentColor: "#34a853",
        linkedinHref: "https://www.linkedin.com/in/shikha-mishra-26a574327/",
        image: "/images/team/shikha-mishra.webp",
      },
      {
        id: "lead-pushkar-singh",
        name: "Pushkar Singh",
        subtitle: "IoT & Cyber Security Lead",
        initials: "PS",
        accentColor: "#4285f4",
        linkedinHref: "https://www.linkedin.com/in/pushkar-singh-a63972305/",
        image: "/images/team/pushkar-singh.webp",
      },
    ],
  },
  {
    id: "members",
    href: "/team/members",
    label: "Team Members",
    members: [
      {
        id: "member-rohini-tiwari",
        name: "Rohini Tiwari",
        subtitle: "CSE'29",
        initials: "RT",
        accentColor: "#4285f4",
        linkedinHref: "https://www.linkedin.com/in/rohinitiwari/",
        image: "/images/team/rohini-tiwari.webp",
      },
      {
        id: "member-abhinav-rajput",
        name: "Abhinav Rajput",
        subtitle: "CSE'29",
        initials: "AR",
        accentColor: "#ea4335",
        linkedinHref: "https://www.linkedin.com/in/abhinav-rajput-77b733377/",
        image: "/images/team/abhinav-rajput.webp",
      },
      {
        id: "member-samit-shukla",
        name: "Samit Shukla",
        subtitle: "CSE'29",
        initials: "SS",
        accentColor: "#fbbc05",
        linkedinHref: "https://www.linkedin.com/in/samits009/",
        image: "/images/team/samit-shukla.webp",
      },
      {
        id: "member-pranjal-patel",
        name: "Pranjal Patel",
        subtitle: "CSE'29",
        initials: "PP",
        accentColor: "#34a853",
        linkedinHref: "https://www.linkedin.com/in/pranjal-patel-b735b8381/",
        image: "/images/team/pranjal-patel.webp",
      },
      {
        id: "member-divyansh-shukla",
        name: "Divyansh Shukla",
        subtitle: "IT'29",
        initials: "DS",
        accentColor: "#4285f4",
        linkedinHref: "https://www.linkedin.com/in/itsdivyanshuno/",
        image: "/images/team/divyansh-shukla.webp",
      },
      {
        id: "member-manoj-yadav",
        name: "Manoj Yadav",
        subtitle: "CSE'29",
        initials: "MY",
        accentColor: "#ea4335",
        linkedinHref: "https://www.linkedin.com/in/manoj-yadav-3a864a28a/",
        image: "/images/team/manoj-yadav.webp",
      },
      {
        id: "member-tanmay-goel",
        name: "Tanmay Goel",
        subtitle: "BS'29",
        initials: "TG",
        accentColor: "#fbbc05",
        linkedinHref: "https://www.linkedin.com/in/goeltanmay442/",
        image: "/images/team/tanmay-goel-v2.webp",
      },
      {
        id: "member-aditya-lodhi",
        name: "Aditya Lodhi",
        subtitle: "IT'29",
        initials: "AL",
        accentColor: "#34a853",
        linkedinHref: "https://www.linkedin.com/in/aditya-rajput-54898338a/",
        image: "/images/team/aditya-lodhi.webp",
      },
      {
        id: "member-bal-govind-shukla",
        name: "Bal Govind Shukla",
        subtitle: "CHE'29",
        initials: "BG",
        accentColor: "#4285f4",
        linkedinHref: "https://www.linkedin.com/in/balgovind-shukla-632366244/",
        image: "/images/team/bal-govind-shukla.webp",
      },
    ],
  },
  {
    id: "design",
    href: "/team/design",
    label: "Design Team",
    members: [
      {
        id: "design-shivansh-srivastava",
        name: "Shivansh Srivastava",
        subtitle: "CSE'29",
        initials: "SS",
        accentColor: "#4285f4",
        linkedinHref: "https://www.linkedin.com/in/shivi20/",
        image: "/images/team/shivansh-srivastava.webp",
      },
      {
        id: "design-shruti-singh",
        name: "Shruti Singh",
        subtitle: "IT'29",
        initials: "SS",
        accentColor: "#ea4335",
        linkedinHref: "https://www.linkedin.com/in/shruti-singh-a9582438a/",
        image: "/images/team/shruti-singh.webp",
      },
      {
        id: "design-om-jaiswal",
        name: "Om Jaiswal",
        subtitle: "PT'29",
        initials: "OJ",
        accentColor: "#fbbc05",
        linkedinHref: "https://www.linkedin.com/in/om-jaiswal-305351380/",
        image: "/images/team/om-jaiswal.webp",
      },
      {
        id: "design-mridul-kushwaha",
        name: "Mridul Kushwaha",
        subtitle: "PL'29",
        initials: "MK",
        accentColor: "#34a853",
        linkedinHref: "https://www.linkedin.com/in/mradul-kushwaha-0ab060397/",
        image: "/images/team/mridul-kushwaha.webp",
      },
      {
        id: "design-gaurav-gupta",
        name: "Gaurav Gupta",
        subtitle: "PT'29",
        initials: "GG",
        accentColor: "#4285f4",
        linkedinHref: "https://www.linkedin.com/in/gaurav-gupta-4a3522380/",
        image: "/images/team/gaurav-gupta.webp",
      },
    ],
  },
] as const satisfies readonly TeamCategory[];
