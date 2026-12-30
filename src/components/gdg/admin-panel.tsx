"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type DragEvent,
  type FormEvent,
} from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Calendar,
  Check,
  Eye,
  EyeOff,
  Image as ImageIcon,
  Link2,
  Lock,
  LogOut,
  Pencil,
  Plus,
  Search,
  Share2,
  Trash2,
  Upload,
  Users,
  X,
} from "lucide-react";
import { getEventHref, isUpcomingEvent, type GdgEvent } from "@/lib/events";
import type { TeamCategory, TeamCategoryId, TeamMember } from "@/lib/site-data";
import type { PastTeamCohort, PastTeamMember } from "@/lib/team-archive";
import type { LiveMediaItem } from "@/lib/live-data";
import { compressImageToWebP } from "@/lib/image-compress";
import { cn } from "@/lib/utils";

type AdminTab = "events" | "team" | "media";
type EventFilter = "all" | "upcoming" | "previous";
type TeamAdminFilter = TeamCategoryId | "archive";

const GDG_ACCENTS = [
  { label: "Blue", value: "#4285f4" },
  { label: "Red", value: "#ea4335" },
  { label: "Yellow", value: "#fbbc05" },
  { label: "Green", value: "#34a853" },
] as const;

type EventFormState = {
  previousSlug: string;
  slug: string;
  name: string;
  date: string;
  isoDate: string;
  type: string;
  accentColor: string;
  poster: boolean;
  image: string;
  about: string;
  link: string;
  instagramPost: string;
  sessionTitle: string;
  schedule: string;
  venue: string;
  format: string;
  organizer: string;
  descriptionText: string;
};

const EMPTY_EVENT_FORM: EventFormState = {
  previousSlug: "",
  slug: "",
  name: "",
  date: "",
  isoDate: "",
  type: "Workshop",
  accentColor: "#4285f4",
  poster: false,
  image: "/api/assets/events/gdg-default-event.webp",
  about: "",
  link: "",
  instagramPost: "",
  sessionTitle: "",
  schedule: "",
  venue: "",
  format: "",
  organizer: "GDG on Campus HBTU",
  descriptionText: "",
};

type MemberFormState = {
  id: string;
  category: TeamCategoryId;
  name: string;
  subtitle: string;
  linkedinHref: string;
  accentColor: string;
  image: string;
};

const EMPTY_MEMBER_FORM: MemberFormState = {
  id: "",
  category: "leads",
  name: "",
  subtitle: "",
  linkedinHref: "",
  accentColor: "#4285f4",
  image: "",
};

type ArchiveMemberFormState = {
  id: string;
  cohort: string;
  name: string;
  role: string;
  branch: string;
  linkedinHref: string;
  announcementUrl: string;
  slide: string;
  accentColor: string;
  image: string;
};

const EMPTY_ARCHIVE_FORM: ArchiveMemberFormState = {
  id: "",
  cohort: "2025-26",
  name: "",
  role: "",
  branch: "",
  linkedinHref: "",
  announcementUrl: "",
  slide: "",
  accentColor: "#4285f4",
  image: "",
};

type MediaFormState = {
  id: string;
  src: string;
  title: string;
  subtitle: string;
  alt: string;
};

const EMPTY_MEDIA_FORM: MediaFormState = {
  id: "",
  src: "",
  title: "",
  subtitle: "GDG On Campus · HBTU",
  alt: "",
};

async function uploadToR2(
  file: File,
  folder: "events" | "team" | "media"
): Promise<string> {
  const compressed = await compressImageToWebP(file, {
    maxSize: folder === "team" ? 256 : 1400,
    square: folder === "team",
    quality: 0.84,
  });
  const form = new FormData();
  form.append("file", compressed);
  form.append("folder", folder);

  const res = await fetch("/api/admin/upload", {
    method: "POST",
    body: form,
  });
  const data = (await res.json()) as { url?: string; error?: string };
  if (!res.ok || !data.url) {
    throw new Error(data.error ?? "Upload failed");
  }
  return data.url;
}

const INPUT_CLASS =
  "w-full rounded-[6px] border border-[#dcd4c3] bg-[#f6f0e4] px-3.5 py-2.5 text-[14px] text-[#1e1c19] placeholder:text-[#8c8375] transition-colors focus:border-[#4285f4] focus:bg-[#fcfaf5] focus:outline-none dark:border-[#332e27] dark:bg-[#131210] dark:text-[#f3ede0] dark:placeholder:text-[#6e675d] dark:focus:border-[#4285f4] dark:focus:bg-[#171512]";

const LABEL_CLASS =
  "mb-1.5 block font-mono text-[10.5px] font-semibold tracking-[0.12em] text-[#7a7265] uppercase dark:text-[#9e9587]";

type ImageDropzoneProps = {
  readonly value: string;
  readonly uploading: boolean;
  readonly hint: string;
  readonly previewShape?: "rect" | "circle";
  readonly multiple?: boolean;
  readonly onFile: (file: File) => void;
  readonly onMultipleFiles?: (files: File[]) => void;
  readonly onUrlChange: (url: string) => void;
};

function ImageDropzone({
  value,
  uploading,
  hint,
  previewShape = "rect",
  multiple = false,
  onFile,
  onMultipleFiles,
  onUrlChange,
}: ImageDropzoneProps) {
  const [dragging, setDragging] = useState(false);

  const handleFiles = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    const images = Array.from(fileList).filter((f) =>
      f.type.startsWith("image/")
    );
    if (images.length === 0) return;
    if (multiple && images.length > 1 && onMultipleFiles) {
      onMultipleFiles(images);
    } else {
      onFile(images[0]);
    }
  };

  const handleDrop = (e: DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    setDragging(false);
    handleFiles(e.dataTransfer.files);
  };

  return (
    <div className="space-y-2.5">
      <label
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={cn(
          "group relative flex cursor-pointer flex-col items-center justify-center gap-2 rounded-[8px] border border-dashed p-5 text-center transition-colors",
          dragging
            ? "border-[#4285f4] bg-[#4285f4]/8"
            : "border-[#cfc5b2] bg-[#f6f0e4]/70 hover:border-[#4285f4]/70 hover:bg-[#f6f0e4] dark:border-[#3a342c] dark:bg-[#131210]/70 dark:hover:border-[#4285f4]/70 dark:hover:bg-[#131210]"
        )}
      >
        {value ? (
          <img
            src={value}
            alt="Preview"
            className={cn(
              "border border-[#dcd4c3] dark:border-[#332e27]",
              previewShape === "circle"
                ? "size-20 rounded-full object-cover object-top"
                : "max-h-40 w-full rounded-[6px] object-contain"
            )}
          />
        ) : (
          <span className="inline-flex size-10 items-center justify-center rounded-full border border-[#dcd4c3] bg-[#f9f5ec] text-[#5c554b] dark:border-[#332e27] dark:bg-[#1b1916] dark:text-[#9e9587]">
            <Upload className="size-4" />
          </span>
        )}
        <div className="text-[13px] font-semibold text-[#1e1c19] dark:text-[#f3ede0]">
          {uploading
            ? "Optimizing to WebP & uploading..."
            : value
              ? "Click or drop a new image to replace"
              : "Drop an image here or click to upload"}
        </div>
        <div className="font-mono text-[10.5px] text-[#7a7265] dark:text-[#9e9587]">
          {hint}
        </div>
        <input
          type="file"
          accept="image/*"
          multiple={multiple}
          disabled={uploading}
          className="hidden"
          onChange={(e) => {
            handleFiles(e.target.files);
            e.target.value = "";
          }}
        />
      </label>

      <input
        value={value}
        onChange={(e) => onUrlChange(e.target.value)}
        placeholder="Or paste an image URL (/images/... or /api/assets/...)"
        className={cn(INPUT_CLASS, "font-mono text-[12px]")}
      />
    </div>
  );
}

type DrawerProps = {
  readonly open: boolean;
  readonly title: string;
  readonly subtitle: string;
  readonly onClose: () => void;
  readonly children: React.ReactNode;
};

function SlideDrawer({
  open,
  title,
  subtitle,
  onClose,
  children,
}: DrawerProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-[540px] flex-col border-l border-[#dcd4c3] bg-[#f9f5ec] shadow-2xl dark:border-[#2e2a24] dark:bg-[#191714]"
      >
        <div
          className="h-[3px] w-full shrink-0"
          style={{
            background:
              "linear-gradient(90deg, #4285f4 0%, #ea4335 35%, #fbbc05 68%, #34a853 100%)",
          }}
        />
        <div className="flex items-center justify-between border-b border-[#dfd7c7] px-6 py-4 dark:border-[#2a2620]">
          <div>
            <p className="font-mono text-[10.5px] font-semibold tracking-[0.14em] text-[#7a7265] uppercase dark:text-[#9e9587]">
              {subtitle}
            </p>
            <h2 className="font-serif text-[22px] font-bold text-[#1e1c19] dark:text-[#f3ede0]">
              {title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close panel"
            className="inline-flex size-9 items-center justify-center rounded-full border border-[#dcd4c3] bg-[#f6f0e4] text-[#1e1c19] transition-colors hover:bg-[#ede5d4] dark:border-[#332e27] dark:bg-[#131210] dark:text-[#f3ede0] dark:hover:bg-[#26221d]"
          >
            <X className="size-4" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-6 py-6">{children}</div>
      </div>
    </div>
  );
}

export function AdminPanel() {
  const [authState, setAuthState] = useState<"checking" | "locked" | "ready">(
    "checking"
  );
  const [catchphrase, setCatchphrase] = useState("");
  const [showSecret, setShowSecret] = useState(false);
  const [authError, setAuthError] = useState("");
  const [authSubmitting, setAuthSubmitting] = useState(false);

  const [tab, setTab] = useState<AdminTab>("events");
  const [search, setSearch] = useState("");
  const [eventFilter, setEventFilter] = useState<EventFilter>("all");
  const [teamFilter, setTeamFilter] = useState<TeamAdminFilter>("leads");

  const [toast, setToast] = useState<{
    type: "ok" | "err";
    text: string;
  } | null>(null);

  const [events, setEvents] = useState<GdgEvent[]>([]);
  const [teamCategories, setTeamCategories] = useState<TeamCategory[]>([]);
  const [archiveCohorts, setArchiveCohorts] = useState<PastTeamCohort[]>([]);
  const [mediaItems, setMediaItems] = useState<LiveMediaItem[]>([]);
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<string | null>(null);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [eventForm, setEventForm] = useState<EventFormState>(EMPTY_EVENT_FORM);
  const [editingEvent, setEditingEvent] = useState(false);

  const [memberForm, setMemberForm] =
    useState<MemberFormState>(EMPTY_MEMBER_FORM);
  const [editingMember, setEditingMember] = useState(false);

  const [archiveForm, setArchiveForm] =
    useState<ArchiveMemberFormState>(EMPTY_ARCHIVE_FORM);
  const [editingArchive, setEditingArchive] = useState(false);

  const [mediaForm, setMediaForm] = useState<MediaFormState>(EMPTY_MEDIA_FORM);
  const [editingMedia, setEditingMedia] = useState(false);

  const notify = useCallback((type: "ok" | "err", text: string) => {
    setToast({ type, text });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3800);
    return () => clearTimeout(t);
  }, [toast]);

  const loadAll = useCallback(async () => {
    try {
      const [evRes, tmRes, arRes, mdRes] = await Promise.all([
        fetch("/api/events"),
        fetch("/api/team"),
        fetch("/api/team-archive"),
        fetch("/api/media"),
      ]);
      if (evRes.ok) {
        const data = (await evRes.json()) as { events?: GdgEvent[] };
        setEvents(data.events ?? []);
      }
      if (tmRes.ok) {
        const data = (await tmRes.json()) as { categories?: TeamCategory[] };
        setTeamCategories(data.categories ?? []);
      }
      if (arRes.ok) {
        const data = (await arRes.json()) as { cohorts?: PastTeamCohort[] };
        setArchiveCohorts(data.cohorts ?? []);
      }
      if (mdRes.ok) {
        const data = (await mdRes.json()) as { items?: LiveMediaItem[] };
        setMediaItems(data.items ?? []);
      }
    } catch {
      notify("err", "Failed to load data from Cloudflare D1");
    }
  }, [notify]);

  useEffect(() => {
    fetch("/api/admin/auth")
      .then((res) => (res.ok ? res.json() : { authenticated: false }))
      .then((data: { authenticated?: boolean }) => {
        if (data.authenticated) {
          setAuthState("ready");
          void loadAll();
        } else {
          setAuthState("locked");
        }
      })
      .catch(() => setAuthState("locked"));
  }, [loadAll]);

  useEffect(() => {
    if (authState !== "ready") return;
    const IDLE_MS = 5 * 60 * 1000;
    const REFRESH_THROTTLE_MS = 60 * 1000;
    let lastRefresh = Date.now();
    let timer: ReturnType<typeof setTimeout>;

    const expireSession = () => {
      void fetch("/api/admin/auth", { method: "DELETE" });
      setDrawerOpen(false);
      setToast(null);
      setAuthError("Session expired after 5 minutes of inactivity.");
      setAuthState("locked");
    };

    const resetIdle = () => {
      clearTimeout(timer);
      timer = setTimeout(expireSession, IDLE_MS);
      const now = Date.now();
      if (now - lastRefresh >= REFRESH_THROTTLE_MS) {
        lastRefresh = now;
        void fetch("/api/admin/auth")
          .then((res) => (res.ok ? res.json() : { authenticated: false }))
          .then((data: { authenticated?: boolean }) => {
            if (!data.authenticated) {
              expireSession();
            }
          })
          .catch(() => {});
      }
    };

    timer = setTimeout(expireSession, IDLE_MS);
    const events: (keyof WindowEventMap)[] = [
      "pointerdown",
      "keydown",
      "scroll",
      "touchstart",
    ];
    for (const ev of events) {
      window.addEventListener(ev, resetIdle, { passive: true });
    }

    return () => {
      clearTimeout(timer);
      for (const ev of events) {
        window.removeEventListener(ev, resetIdle);
      }
    };
  }, [authState]);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setAuthSubmitting(true);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ catchphrase }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        setAuthError(data.error ?? "Invalid catchphrase");
        return;
      }
      setCatchphrase("");
      setAuthState("ready");
      await loadAll();
    } catch {
      setAuthError("Unable to reach authentication endpoint");
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthState("locked");
    setDrawerOpen(false);
    setToast(null);
  };

  const upcomingCount = useMemo(
    () => events.filter((e) => isUpcomingEvent(e)).length,
    [events]
  );

  const totalMembers = useMemo(
    () => teamCategories.reduce((acc, c) => acc + c.members.length, 0),
    [teamCategories]
  );

  const visibleEvents = useMemo(() => {
    const q = search.trim().toLowerCase();
    return events.filter((e) => {
      if (eventFilter === "upcoming" && !isUpcomingEvent(e)) return false;
      if (eventFilter === "previous" && isUpcomingEvent(e)) return false;
      if (!q) return true;
      return (
        e.name.toLowerCase().includes(q) ||
        e.type.toLowerCase().includes(q) ||
        e.date.toLowerCase().includes(q)
      );
    });
  }, [events, eventFilter, search]);

  const activeTeamCategory =
    teamFilter === "archive"
      ? undefined
      : (teamCategories.find((c) => c.id === teamFilter) ?? teamCategories[0]);

  const allArchiveMembers = useMemo(
    () => archiveCohorts.flatMap((c) => c.members),
    [archiveCohorts]
  );

  const visibleArchiveMembers = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return allArchiveMembers;
    return allArchiveMembers.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.role.toLowerCase().includes(q) ||
        m.cohort.toLowerCase().includes(q) ||
        m.branch.toLowerCase().includes(q)
    );
  }, [allArchiveMembers, search]);

  const visibleMembers = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = activeTeamCategory?.members ?? [];
    if (!q) return list;
    return list.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.subtitle.toLowerCase().includes(q)
    );
  }, [activeTeamCategory, search]);

  const visibleMedia = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return mediaItems;
    return mediaItems.filter(
      (m) =>
        m.title.toLowerCase().includes(q) ||
        m.subtitle.toLowerCase().includes(q)
    );
  }, [mediaItems, search]);

  const openNewDrawer = () => {
    if (tab === "events") {
      setEventForm(EMPTY_EVENT_FORM);
      setEditingEvent(false);
    } else if (tab === "team") {
      if (teamFilter === "archive") {
        setArchiveForm(EMPTY_ARCHIVE_FORM);
        setEditingArchive(false);
      } else {
        setMemberForm({ ...EMPTY_MEMBER_FORM, category: teamFilter });
        setEditingMember(false);
      }
    } else {
      setMediaForm(EMPTY_MEDIA_FORM);
      setEditingMedia(false);
    }
    setDrawerOpen(true);
  };

  const handleUpload = async (
    file: File,
    folder: "events" | "team" | "media",
    target?: "archive"
  ) => {
    setUploading(true);
    try {
      const url = await uploadToR2(file, folder);
      if (target === "archive") {
        setArchiveForm((prev) => ({ ...prev, image: url }));
      } else if (folder === "events") {
        setEventForm((prev) => ({ ...prev, image: url }));
      } else if (folder === "team") {
        setMemberForm((prev) => ({ ...prev, image: url }));
      } else {
        setMediaForm((prev) => ({
          ...prev,
          src: url,
          title: prev.title || file.name.replace(/\.[^.]+$/, ""),
          alt: prev.alt || prev.title || "GDG HBTU campus highlight",
        }));
      }
      notify("ok", "Optimized to WebP and uploaded to Cloudflare R2");
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleBatchMediaUpload = async (files: File[]) => {
    setUploading(true);
    setBusy(true);
    let uploadedCount = 0;
    try {
      const baseTitle = mediaForm.title.trim();
      const subtitle = mediaForm.subtitle.trim() || "GDG On Campus · HBTU";
      for (let i = 0; i < files.length; i += 1) {
        const file = files[i];
        setUploadProgress(`Uploading ${i + 1} of ${files.length}...`);
        const url = await uploadToR2(file, "media");
        const cleanName = file.name
          .replace(/\.[^.]+$/, "")
          .replace(/[-_]+/g, " ")
          .trim();
        const title = baseTitle
          ? `${baseTitle} ${i + 1}`
          : cleanName || "Campus Highlight";
        const res = await fetch("/api/admin/media", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            src: url,
            title,
            subtitle,
            alt: title,
          }),
        });
        if (!res.ok) {
          throw new Error(`Failed saving photo ${i + 1}`);
        }
        uploadedCount += 1;
      }
      setDrawerOpen(false);
      await loadAll();
      notify("ok", `Uploaded ${uploadedCount} photos to gallery`);
    } catch (err) {
      await loadAll();
      notify(
        "err",
        err instanceof Error
          ? `${err.message}${uploadedCount > 0 ? ` (${uploadedCount} saved)` : ""}`
          : "Batch upload failed"
      );
    } finally {
      setUploadProgress(null);
      setUploading(false);
      setBusy(false);
    }
  };

  const handleSaveEvent = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const paragraphs = eventForm.descriptionText
        .split(/\n{2,}/)
        .map((p) => p.trim())
        .filter(Boolean);

      const hasDetails =
        Boolean(eventForm.sessionTitle.trim()) ||
        Boolean(eventForm.schedule.trim()) ||
        Boolean(eventForm.venue.trim()) ||
        Boolean(eventForm.format.trim()) ||
        Boolean(eventForm.organizer.trim()) ||
        paragraphs.length > 0;

      const res = await fetch("/api/admin/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          previousSlug: eventForm.previousSlug || undefined,
          name: eventForm.name,
          date: eventForm.date,
          isoDate: eventForm.isoDate || null,
          type: eventForm.type,
          accentColor: eventForm.accentColor,
          poster: eventForm.poster,
          image: eventForm.image,
          about: eventForm.about,
          link: eventForm.link || null,
          instagramPost: eventForm.instagramPost || null,
          details: hasDetails
            ? {
                sessionTitle: eventForm.sessionTitle,
                schedule: eventForm.schedule,
                venue: eventForm.venue,
                format: eventForm.format,
                organizer: eventForm.organizer,
                description: paragraphs,
              }
            : null,
        }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(data.error ?? "Failed to save event");
      setDrawerOpen(false);
      await loadAll();
      notify("ok", editingEvent ? "Event updated" : "Event published");
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Save failed");
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteEvent = async (event: GdgEvent) => {
    if (!window.confirm(`Delete "${event.name}"?`)) return;
    setBusy(true);
    try {
      const res = await fetch(
        `/api/admin/events?slug=${encodeURIComponent(event.slug)}`,
        { method: "DELETE" }
      );
      if (!res.ok) throw new Error("Failed to delete event");
      await loadAll();
      notify("ok", `Deleted "${event.name}"`);
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Delete failed");
    } finally {
      setBusy(false);
    }
  };

  const startEditEvent = (event: GdgEvent) => {
    setEventForm({
      previousSlug: event.slug,
      slug: event.slug,
      name: event.name,
      date: event.date,
      isoDate: event.isoDate ?? "",
      type: event.type,
      accentColor: event.accentColor,
      poster: Boolean(event.poster),
      image: event.image,
      about: event.about,
      link: event.link ?? "",
      instagramPost: event.instagramPost ?? "",
      sessionTitle: event.details?.sessionTitle ?? "",
      schedule: event.details?.schedule ?? "",
      venue: event.details?.venue ?? "",
      format: event.details?.format ?? "",
      organizer: event.details?.organizer ?? "",
      descriptionText: event.details?.description?.join("\n\n") ?? "",
    });
    setEditingEvent(true);
    setDrawerOpen(true);
  };

  const handleSaveMember = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await fetch("/api/admin/team", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: memberForm.id || undefined,
          category: memberForm.category,
          name: memberForm.name,
          subtitle: memberForm.subtitle,
          linkedinHref: memberForm.linkedinHref,
          accentColor: memberForm.accentColor,
          image: memberForm.image || null,
        }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(data.error ?? "Failed to save member");
      setTeamFilter(memberForm.category);
      setDrawerOpen(false);
      await loadAll();
      notify("ok", editingMember ? "Member updated" : "Member added");
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Save failed");
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteMember = async (member: TeamMember) => {
    if (!window.confirm(`Remove "${member.name}" from the team?`)) return;
    setBusy(true);
    try {
      const res = await fetch(
        `/api/admin/team?id=${encodeURIComponent(member.id)}`,
        { method: "DELETE" }
      );
      if (!res.ok) throw new Error("Failed to remove member");
      await loadAll();
      notify("ok", `Removed "${member.name}"`);
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Delete failed");
    } finally {
      setBusy(false);
    }
  };

  const startEditMember = (member: TeamMember, category: TeamCategoryId) => {
    setMemberForm({
      id: member.id,
      category,
      name: member.name,
      subtitle: member.subtitle,
      linkedinHref: member.linkedinHref,
      accentColor: member.accentColor,
      image: member.image ?? "",
    });
    setEditingMember(true);
    setDrawerOpen(true);
  };

  const handleSaveArchiveMember = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const slideNum = archiveForm.slide.trim()
        ? Number(archiveForm.slide.trim())
        : null;
      const res = await fetch("/api/admin/team-archive", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: archiveForm.id || undefined,
          cohort: archiveForm.cohort,
          name: archiveForm.name,
          role: archiveForm.role,
          branch: archiveForm.branch,
          linkedinHref: archiveForm.linkedinHref,
          announcementUrl: archiveForm.announcementUrl || null,
          slide: slideNum && Number.isFinite(slideNum) ? slideNum : null,
          accentColor: archiveForm.accentColor,
          image: archiveForm.image,
        }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(data.error ?? "Failed to save past member");
      setDrawerOpen(false);
      await loadAll();
      notify("ok", editingArchive ? "Archive member updated" : "Archive member added");
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Save failed");
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteArchiveMember = async (member: PastTeamMember) => {
    if (!window.confirm(`Remove "${member.name}" from ${member.cohort} archive?`)) return;
    setBusy(true);
    try {
      const res = await fetch(
        `/api/admin/team-archive?id=${encodeURIComponent(member.id)}`,
        { method: "DELETE" }
      );
      if (!res.ok) throw new Error("Failed to remove archive member");
      await loadAll();
      notify("ok", `Removed "${member.name}"`);
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Delete failed");
    } finally {
      setBusy(false);
    }
  };

  const startEditArchiveMember = (member: PastTeamMember) => {
    setArchiveForm({
      id: member.id,
      cohort: member.cohort,
      name: member.name,
      role: member.role,
      branch: member.branch,
      linkedinHref: member.linkedinHref,
      announcementUrl: member.announcementUrl ?? "",
      slide: member.slide ? String(member.slide) : "",
      accentColor: member.accentColor,
      image: member.image,
    });
    setEditingArchive(true);
    setDrawerOpen(true);
  };

  const handleSaveMedia = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await fetch("/api/admin/media", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: mediaForm.id || undefined,
          src: mediaForm.src,
          title: mediaForm.title,
          subtitle: mediaForm.subtitle,
          alt: mediaForm.alt || mediaForm.title,
        }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(data.error ?? "Failed to save photo");
      setDrawerOpen(false);
      await loadAll();
      notify("ok", editingMedia ? "Photo updated" : "Photo added to gallery");
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Save failed");
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteMedia = async (item: LiveMediaItem) => {
    if (!item.id) return;
    if (!window.confirm(`Delete "${item.title}" from media gallery?`)) return;
    setBusy(true);
    try {
      const res = await fetch(
        `/api/admin/media?id=${encodeURIComponent(item.id)}`,
        { method: "DELETE" }
      );
      if (!res.ok) throw new Error("Failed to delete media");
      await loadAll();
      notify("ok", `Deleted "${item.title}"`);
    } catch (err) {
      notify("err", err instanceof Error ? err.message : "Delete failed");
    } finally {
      setBusy(false);
    }
  };

  if (authState === "checking") {
    return (
      <div className="mx-auto flex min-h-[72vh] max-w-[440px] items-center justify-center px-6">
        <div className="flex items-center gap-3 font-mono text-[12px] tracking-[0.14em] text-[#7a7265] uppercase dark:text-[#9e9587]">
          <span className="size-2 animate-pulse rounded-full bg-[#4285f4]" />
          <span>Verifying session...</span>
        </div>
      </div>
    );
  }

  if (authState === "locked") {
    return (
      <div className="mx-auto flex min-h-[76vh] max-w-[440px] items-center justify-center px-6 py-16">
        <form
          onSubmit={handleLogin}
          className="w-full overflow-hidden rounded-[10px] border border-[#dcd4c3] bg-[#f9f5ec] shadow-[0_20px_50px_rgba(38,30,18,0.1)] dark:border-[#2e2a24] dark:bg-[#1b1916] dark:shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
        >
          <div
            className="h-[3px] w-full"
            style={{
              background:
                "linear-gradient(90deg, #4285f4 0%, #ea4335 35%, #fbbc05 68%, #34a853 100%)",
            }}
          />
          <div className="p-8">
            <div className="mb-6 flex items-center gap-3.5">
              <span className="inline-flex size-11 items-center justify-center rounded-full border border-[#1e1c19]/25 bg-[#f6f0e4] text-[#1e1c19] dark:border-[#f3ede0]/25 dark:bg-[#131210] dark:text-[#f3ede0]">
                <Lock className="size-4" />
              </span>
              <div>
                <p className="font-mono text-[10.5px] font-semibold tracking-[0.16em] text-[#7a7265] uppercase dark:text-[#9e9587]">
                  GDG HBTU · PRIVATE
                </p>
                <h1 className="font-serif text-[23px] font-bold tracking-[-0.01em] text-[#1e1c19] dark:text-[#f3ede0]">
                  Chapter Console
                </h1>
              </div>
            </div>

            <label htmlFor="admin-catchphrase" className={LABEL_CLASS}>
              Admin Catchphrase
            </label>
            <div className="relative">
              <input
                id="admin-catchphrase"
                type={showSecret ? "text" : "password"}
                autoComplete="current-password"
                autoFocus
                required
                value={catchphrase}
                onChange={(e) => setCatchphrase(e.target.value)}
                placeholder="Enter catchphrase"
                className={cn(INPUT_CLASS, "pr-10")}
              />
              <button
                type="button"
                onClick={() => setShowSecret((s) => !s)}
                aria-label={showSecret ? "Hide catchphrase" : "Show catchphrase"}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#7a7265] hover:text-[#1e1c19] dark:text-[#9e9587] dark:hover:text-[#f3ede0]"
              >
                {showSecret ? (
                  <EyeOff className="size-4" />
                ) : (
                  <Eye className="size-4" />
                )}
              </button>
            </div>

            {authError ? (
              <p className="mt-2.5 text-[13px] font-medium text-[#ea4335]">
                {authError}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={authSubmitting}
              className="mt-6 inline-flex w-full cursor-pointer items-center justify-center rounded-[6px] bg-[#1e1c19] px-4 py-3 text-[12px] font-semibold tracking-[0.14em] text-[#f6f0e4] uppercase transition-colors hover:bg-[#312d28] disabled:opacity-50 dark:bg-[#f3ede0] dark:text-[#131210] dark:hover:bg-[#e3dac7]"
            >
              {authSubmitting ? "Verifying..." : "Unlock Console"}
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-[1360px] px-6 py-10 sm:px-10 lg:px-14 lg:py-14">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#dfd7c7] pb-6 dark:border-[#2a2620]">
        <div>
          <div className="mb-1.5 flex items-center gap-2">
            <span className="size-2 rounded-full bg-[#34a853]" />
            <span className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#7a7265] uppercase dark:text-[#9e9587]">
              GDG HBTU · LIVE CONTENT MANAGER
            </span>
          </div>
          <h1 className="font-serif text-[30px] font-bold tracking-[-0.015em] text-[#1e1c19] sm:text-[38px] dark:text-[#f3ede0]">
            Chapter Console
          </h1>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#1e1c19]/25 bg-[#f9f5ec] px-4 py-2 text-[11.5px] font-semibold tracking-[0.12em] text-[#1e1c19] uppercase transition-colors hover:bg-[#ede5d4] dark:border-[#f3ede0]/25 dark:bg-[#1b1916] dark:text-[#f3ede0] dark:hover:bg-[#26221d]"
        >
          <LogOut className="size-3.5" />
          <span>Lock Session</span>
        </button>
      </div>

      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {(
          [
            {
              id: "events" as const,
              label: "Events",
              count: events.length,
              meta: `${upcomingCount} upcoming · ${events.length - upcomingCount} previous`,
              accent: "#ea4335",
              icon: Calendar,
            },
            {
              id: "team" as const,
              label: "Team",
              count: totalMembers,
              meta: teamCategories.map((c) => `${c.members.length} ${c.label.split(" ")[0]}`).join(" · "),
              accent: "#fbbc05",
              icon: Users,
            },
            {
              id: "media" as const,
              label: "Media Gallery",
              count: mediaItems.length,
              meta: "Campus photos & highlights",
              accent: "#34a853",
              icon: ImageIcon,
            },
          ] as const
        ).map((card) => {
          const Icon = card.icon;
          const active = tab === card.id;
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => {
                setTab(card.id);
                setSearch("");
              }}
              className={cn(
                "group relative flex cursor-pointer items-start justify-between overflow-hidden rounded-[8px] border p-5 text-left transition-all",
                active
                  ? "border-[#1e1c19] bg-[#f9f5ec] shadow-[0_10px_26px_rgba(38,30,18,0.08)] dark:border-[#f3ede0] dark:bg-[#1f1c18] dark:shadow-[0_12px_30px_rgba(0,0,0,0.45)]"
                  : "border-[#dcd4c3] bg-[#f9f5ec]/70 hover:border-[#bfb5a2] hover:bg-[#f9f5ec] dark:border-[#2e2a24] dark:bg-[#1b1916]/75 dark:hover:border-[#443d34] dark:hover:bg-[#1b1916]"
              )}
            >
              <span
                className="absolute inset-x-0 top-0 h-[3px] transition-opacity"
                style={{
                  backgroundColor: card.accent,
                  opacity: active ? 1 : 0.35,
                }}
              />
              <div>
                <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[#7a7265] uppercase dark:text-[#9e9587]">
                  {card.label}
                </p>
                <p className="mt-1 font-serif text-[32px] font-bold leading-none text-[#1e1c19] dark:text-[#f3ede0]">
                  {card.count}
                </p>
                <p className="mt-2 text-[12.5px] text-[#665f54] dark:text-[#9e9587]">
                  {card.meta}
                </p>
              </div>
              <span className="inline-flex size-9 items-center justify-center rounded-full border border-[#dcd4c3] bg-[#f6f0e4] text-[#1e1c19] dark:border-[#332e27] dark:bg-[#131210] dark:text-[#f3ede0]">
                <Icon className="size-4" />
              </span>
            </button>
          );
        })}
      </div>

      <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="flex flex-1 flex-wrap items-center gap-3">
          <div className="relative w-full sm:max-w-[300px]">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#8c8375]" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={
                tab === "events"
                  ? "Search events..."
                  : tab === "team"
                    ? "Search members..."
                    : "Search photos..."
              }
              className={cn(INPUT_CLASS, "pl-9")}
            />
          </div>

          {tab === "events" ? (
            <div className="inline-flex items-center gap-1 rounded-[6px] border border-[#dcd4c3] bg-[#f9f5ec] p-1 dark:border-[#2e2a24] dark:bg-[#1b1916]">
              {(
                [
                  { id: "all", label: `All (${events.length})` },
                  { id: "upcoming", label: `Upcoming (${upcomingCount})` },
                  {
                    id: "previous",
                    label: `Previous (${events.length - upcomingCount})`,
                  },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setEventFilter(f.id)}
                  className={cn(
                    "cursor-pointer rounded-[4px] px-3 py-1.5 text-[12px] font-semibold transition-colors",
                    eventFilter === f.id
                      ? "bg-[#1e1c19] text-[#f6f0e4] dark:bg-[#f3ede0] dark:text-[#131210]"
                      : "text-[#5c554b] hover:bg-[#ede5d4] dark:text-[#9e9587] dark:hover:bg-[#26221d]"
                  )}
                >
                  {f.label}
                </button>
              ))}
            </div>
          ) : null}

          {tab === "team" ? (
            <div className="inline-flex flex-wrap items-center gap-1 rounded-[6px] border border-[#dcd4c3] bg-[#f9f5ec] p-1 dark:border-[#2e2a24] dark:bg-[#1b1916]">
              {teamCategories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setTeamFilter(cat.id)}
                  className={cn(
                    "cursor-pointer rounded-[4px] px-3 py-1.5 text-[12px] font-semibold transition-colors",
                    teamFilter === cat.id
                      ? "bg-[#1e1c19] text-[#f6f0e4] dark:bg-[#f3ede0] dark:text-[#131210]"
                      : "text-[#5c554b] hover:bg-[#ede5d4] dark:text-[#9e9587] dark:hover:bg-[#26221d]"
                  )}
                >
                  {cat.label} ({cat.members.length})
                </button>
              ))}
              <button
                type="button"
                onClick={() => setTeamFilter("archive")}
                className={cn(
                  "cursor-pointer rounded-[4px] px-3 py-1.5 text-[12px] font-semibold transition-colors",
                  teamFilter === "archive"
                    ? "bg-[#1e1c19] text-[#f6f0e4] dark:bg-[#f3ede0] dark:text-[#131210]"
                    : "text-[#5c554b] hover:bg-[#ede5d4] dark:text-[#9e9587] dark:hover:bg-[#26221d]"
                )}
              >
                Past Teams ({allArchiveMembers.length})
              </button>
            </div>
          ) : null}
        </div>

        <button
          type="button"
          onClick={openNewDrawer}
          className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-[6px] bg-[#1e1c19] px-4 py-2.5 text-[12px] font-semibold tracking-[0.1em] text-[#f6f0e4] uppercase transition-colors hover:bg-[#312d28] dark:bg-[#f3ede0] dark:text-[#131210] dark:hover:bg-[#e3dac7]"
        >
          <Plus className="size-4" />
          <span>
            {tab === "events"
              ? "Add Event"
              : tab === "team"
                ? "Add Member"
                : "Upload Photo"}
          </span>
        </button>
      </div>

      {tab === "events" ? (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {visibleEvents.map((event) => {
            const upcoming = isUpcomingEvent(event);
            return (
              <div
                key={event.slug}
                className="group flex flex-col overflow-hidden rounded-[8px] border border-[#dcd4c3] bg-[#f9f5ec] transition-all hover:border-[#bfb5a2] hover:shadow-[0_10px_26px_rgba(38,30,18,0.08)] dark:border-[#2e2a24] dark:bg-[#1b1916] dark:hover:border-[#443d34] dark:hover:shadow-[0_12px_30px_rgba(0,0,0,0.45)]"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#ede5d4]/60 dark:bg-[#131210]">
                  <img
                    src={event.image}
                    alt={event.name}
                    className={cn(
                      "size-full",
                      event.poster ? "object-contain p-2" : "object-cover"
                    )}
                  />
                  <span
                    className={cn(
                      "absolute left-3 top-3 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-[0.1em] uppercase backdrop-blur-xs",
                      upcoming
                        ? "bg-[#34a853]/90 text-white"
                        : "bg-[#1e1c19]/75 text-[#f6f0e4]"
                    )}
                  >
                    {upcoming ? "Upcoming" : "Previous"}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-4">
                  <div className="mb-1.5 flex items-center gap-2 font-mono text-[11px] text-[#7a7265] dark:text-[#9e9587]">
                    <span
                      className="size-2 rounded-full"
                      style={{ backgroundColor: event.accentColor }}
                    />
                    <span>{event.type}</span>
                    <span>·</span>
                    <span className="truncate">{event.date}</span>
                  </div>

                  <h3 className="line-clamp-1 font-serif text-[17px] font-bold text-[#1e1c19] dark:text-[#f3ede0]">
                    {event.name}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-[#5c554b] dark:text-[#b7aea0]">
                    {event.about}
                  </p>

                  <div className="mt-4 flex items-center justify-between border-t border-[#e5dece] pt-3 dark:border-[#2a2620]">
                    <div className="flex items-center gap-2">
                      {event.link ? (
                        <span
                          title="Has Register link"
                          className="inline-flex items-center gap-1 rounded-[4px] border border-[#dcd4c3] bg-[#f6f0e4] px-2 py-0.5 font-mono text-[10px] text-[#5c554b] dark:border-[#332e27] dark:bg-[#131210] dark:text-[#9e9587]"
                        >
                          <Link2 className="size-3" />
                          <span>Register</span>
                        </span>
                      ) : null}
                      {event.instagramPost ? (
                        <span
                          title="Has Instagram post"
                          className="inline-flex items-center gap-1 rounded-[4px] border border-[#dcd4c3] bg-[#f6f0e4] px-2 py-0.5 font-mono text-[10px] text-[#5c554b] dark:border-[#332e27] dark:bg-[#131210] dark:text-[#9e9587]"
                        >
                          <Share2 className="size-3" />
                          <span>Post</span>
                        </span>
                      ) : null}
                    </div>

                    <div className="flex items-center gap-1.5">
                      <Link
                        href={getEventHref(event.slug)}
                        target="_blank"
                        aria-label={`Open ${event.name}`}
                        className="inline-flex size-8 items-center justify-center rounded-[5px] border border-[#dcd4c3] bg-[#f6f0e4] text-[#5c554b] hover:text-[#1e1c19] dark:border-[#332e27] dark:bg-[#131210] dark:text-[#9e9587] dark:hover:text-[#f3ede0]"
                      >
                        <ArrowUpRight className="size-3.5" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => startEditEvent(event)}
                        aria-label={`Edit ${event.name}`}
                        className="inline-flex size-8 cursor-pointer items-center justify-center rounded-[5px] border border-[#dcd4c3] bg-[#f6f0e4] text-[#1e1c19] hover:bg-[#ede5d4] dark:border-[#332e27] dark:bg-[#131210] dark:text-[#f3ede0] dark:hover:bg-[#26221d]"
                      >
                        <Pencil className="size-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleDeleteEvent(event)}
                        aria-label={`Delete ${event.name}`}
                        className="inline-flex size-8 cursor-pointer items-center justify-center rounded-[5px] border border-[#ea4335]/35 bg-[#ea4335]/10 text-[#ea4335] hover:bg-[#ea4335] hover:text-white"
                      >
                        <Trash2 className="size-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : null}

      {tab === "team" && teamFilter !== "archive" ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleMembers.map((member) => (
            <div
              key={member.id}
              className="flex items-center justify-between gap-4 rounded-[8px] border border-[#dcd4c3] bg-[#f9f5ec] p-4 transition-all hover:border-[#bfb5a2] dark:border-[#2e2a24] dark:bg-[#1b1916] dark:hover:border-[#443d34]"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <div className="relative size-12 shrink-0">
                  {member.image ? (
                    <img
                      src={member.image}
                      alt={member.name}
                      className="size-full rounded-full border border-[#dcd4c3] object-cover object-top dark:border-[#332e27]"
                    />
                  ) : (
                    <div className="flex size-full items-center justify-center rounded-full border border-[#dcd4c3] bg-[#ede5d4] font-mono text-[12px] font-bold text-[#5c554b] dark:border-[#332e27] dark:bg-[#24211c] dark:text-[#9e9587]">
                      {member.initials}
                    </div>
                  )}
                  <span
                    className="absolute bottom-0 right-0 size-2.5 rounded-full border-2 border-[#f9f5ec] dark:border-[#1b1916]"
                    style={{ backgroundColor: member.accentColor }}
                  />
                </div>

                <div className="min-w-0">
                  <h3 className="truncate text-[15px] font-bold text-[#1e1c19] dark:text-[#f3ede0]">
                    {member.name}
                  </h3>
                  <p className="truncate text-[12.5px] text-[#665f54] dark:text-[#9e9587]">
                    {member.subtitle}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                <a
                  href={member.linkedinHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${member.name} LinkedIn`}
                  className="inline-flex size-8 items-center justify-center rounded-[5px] border border-[#dcd4c3] bg-[#f6f0e4] text-[#0a66c2] hover:bg-[#0a66c2] hover:text-white dark:border-[#332e27] dark:bg-[#131210]"
                >
                  <ArrowUpRight className="size-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => {
                    if (activeTeamCategory) {
                      startEditMember(member, activeTeamCategory.id);
                    }
                  }}
                  aria-label={`Edit ${member.name}`}
                  className="inline-flex size-8 cursor-pointer items-center justify-center rounded-[5px] border border-[#dcd4c3] bg-[#f6f0e4] text-[#1e1c19] hover:bg-[#ede5d4] dark:border-[#332e27] dark:bg-[#131210] dark:text-[#f3ede0] dark:hover:bg-[#26221d]"
                >
                  <Pencil className="size-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => void handleDeleteMember(member)}
                  aria-label={`Delete ${member.name}`}
                  className="inline-flex size-8 cursor-pointer items-center justify-center rounded-[5px] border border-[#ea4335]/35 bg-[#ea4335]/10 text-[#ea4335] hover:bg-[#ea4335] hover:text-white"
                >
                  <Trash2 className="size-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : null}

      {tab === "team" && teamFilter === "archive" ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleArchiveMembers.map((member) => (
            <div
              key={member.id}
              className="flex items-center justify-between gap-4 rounded-[8px] border border-[#dcd4c3] bg-[#f9f5ec] p-4 transition-all hover:border-[#bfb5a2] dark:border-[#2e2a24] dark:bg-[#1b1916] dark:hover:border-[#443d34]"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <img
                  src={member.image}
                  alt={member.name}
                  className="size-12 shrink-0 rounded-[6px] border border-[#dcd4c3] object-cover dark:border-[#332e27]"
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="rounded-[3px] border border-[#dcd4c3] bg-[#f6f0e4] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#5c554b] dark:border-[#332e27] dark:bg-[#131210] dark:text-[#9e9587]">
                      {member.cohort}
                    </span>
                    <h3 className="truncate text-[14.5px] font-bold text-[#1e1c19] dark:text-[#f3ede0]">
                      {member.name}
                    </h3>
                  </div>
                  <p className="mt-0.5 truncate text-[12px] text-[#665f54] dark:text-[#9e9587]">
                    {member.role} · {member.branch}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => startEditArchiveMember(member)}
                  aria-label={`Edit ${member.name}`}
                  className="inline-flex size-8 cursor-pointer items-center justify-center rounded-[5px] border border-[#dcd4c3] bg-[#f6f0e4] text-[#1e1c19] hover:bg-[#ede5d4] dark:border-[#332e27] dark:bg-[#131210] dark:text-[#f3ede0] dark:hover:bg-[#26221d]"
                >
                  <Pencil className="size-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => void handleDeleteArchiveMember(member)}
                  aria-label={`Delete ${member.name}`}
                  className="inline-flex size-8 cursor-pointer items-center justify-center rounded-[5px] border border-[#ea4335]/35 bg-[#ea4335]/10 text-[#ea4335] hover:bg-[#ea4335] hover:text-white"
                >
                  <Trash2 className="size-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : null}

      {tab === "media" ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
          {visibleMedia.map((item) => (
            <div
              key={item.id ?? item.src}
              className="group overflow-hidden rounded-[8px] border border-[#dcd4c3] bg-[#f9f5ec] transition-all hover:border-[#bfb5a2] dark:border-[#2e2a24] dark:bg-[#1b1916] dark:hover:border-[#443d34]"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#ede5d4]/60 dark:bg-[#131210]">
                <img
                  src={item.src}
                  alt={item.alt}
                  className="size-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex items-center justify-between gap-2 p-3.5">
                <div className="min-w-0">
                  <div className="truncate text-[13.5px] font-bold text-[#1e1c19] dark:text-[#f3ede0]">
                    {item.title}
                  </div>
                  <div className="truncate text-[11.5px] text-[#7a7265] dark:text-[#9e9587]">
                    {item.subtitle}
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    onClick={() => {
                      setMediaForm({
                        id: item.id ?? "",
                        src: item.src,
                        title: item.title,
                        subtitle: item.subtitle,
                        alt: item.alt,
                      });
                      setEditingMedia(true);
                      setDrawerOpen(true);
                    }}
                    aria-label={`Edit ${item.title}`}
                    className="inline-flex size-8 cursor-pointer items-center justify-center rounded-[5px] border border-[#dcd4c3] bg-[#f6f0e4] text-[#1e1c19] hover:bg-[#ede5d4] dark:border-[#332e27] dark:bg-[#131210] dark:text-[#f3ede0] dark:hover:bg-[#26221d]"
                  >
                    <Pencil className="size-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleDeleteMedia(item)}
                    aria-label={`Delete ${item.title}`}
                    className="inline-flex size-8 cursor-pointer items-center justify-center rounded-[5px] border border-[#ea4335]/35 bg-[#ea4335]/10 text-[#ea4335] hover:bg-[#ea4335] hover:text-white"
                  >
                    <Trash2 className="size-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : null}

      <SlideDrawer
        open={drawerOpen}
        subtitle={
          tab === "events"
            ? "EVENTS · D1 + R2"
            : tab === "team"
              ? "TEAM · D1 + R2"
              : "MEDIA · D1 + R2"
        }
        title={
          tab === "events"
            ? editingEvent
              ? "Edit Event"
              : "New Event"
            : tab === "team"
              ? editingMember
                ? "Edit Member"
                : "Add Member"
              : editingMedia
                ? "Edit Photo"
                : "Upload Photo"
        }
        onClose={() => setDrawerOpen(false)}
      >
        {tab === "events" ? (
          <form onSubmit={handleSaveEvent} className="space-y-5">
            <div>
              <label className={LABEL_CLASS}>Event Poster *</label>
              <ImageDropzone
                value={eventForm.image}
                uploading={uploading}
                hint="Auto-compressed to WebP (max 1400px) & stored in Cloudflare R2"
                onFile={(file) => void handleUpload(file, "events")}
                onUrlChange={(url) =>
                  setEventForm((prev) => ({ ...prev, image: url }))
                }
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className={LABEL_CLASS}>Event Name *</label>
                <input
                  required
                  value={eventForm.name}
                  onChange={(e) =>
                    setEventForm((prev) => ({
                      ...prev,
                      name: e.target.value,
                    }))
                  }
                  placeholder="DevFest Kanpur 2027"
                  className={INPUT_CLASS}
                />
              </div>
              <div>
                <label className={LABEL_CLASS}>Event Type *</label>
                <input
                  required
                  value={eventForm.type}
                  onChange={(e) =>
                    setEventForm((prev) => ({ ...prev, type: e.target.value }))
                  }
                  placeholder="Workshop / Hackathon"
                  className={INPUT_CLASS}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className={LABEL_CLASS}>Display Date *</label>
                <input
                  required
                  value={eventForm.date}
                  onChange={(e) =>
                    setEventForm((prev) => ({ ...prev, date: e.target.value }))
                  }
                  placeholder="Jan 31, 2027 or Coming soon"
                  className={INPUT_CLASS}
                />
              </div>
              <div>
                <label className={LABEL_CLASS}>ISO Date (Upcoming sort)</label>
                <input
                  type="date"
                  value={eventForm.isoDate}
                  onChange={(e) =>
                    setEventForm((prev) => ({
                      ...prev,
                      isoDate: e.target.value,
                    }))
                  }
                  className={INPUT_CLASS}
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 rounded-[6px] border border-[#dcd4c3] bg-[#f6f0e4]/60 px-4 py-3 dark:border-[#2e2a24] dark:bg-[#131210]/60">
              <div>
                <span className={cn(LABEL_CLASS, "mb-1")}>GDG Accent</span>
                <div className="flex items-center gap-2">
                  {GDG_ACCENTS.map((c) => (
                    <button
                      key={c.value}
                      type="button"
                      aria-label={c.label}
                      onClick={() =>
                        setEventForm((prev) => ({
                          ...prev,
                          accentColor: c.value,
                        }))
                      }
                      style={{ backgroundColor: c.value }}
                      className={cn(
                        "size-6 cursor-pointer rounded-full border-2 transition-transform",
                        eventForm.accentColor === c.value
                          ? "scale-110 border-[#1e1c19] dark:border-[#f3ede0]"
                          : "border-transparent opacity-70 hover:opacity-100"
                      )}
                    />
                  ))}
                </div>
              </div>

              <label className="flex cursor-pointer items-center gap-2 text-[13px] font-medium text-[#1e1c19] dark:text-[#f3ede0]">
                <input
                  type="checkbox"
                  checked={eventForm.poster}
                  onChange={(e) =>
                    setEventForm((prev) => ({
                      ...prev,
                      poster: e.target.checked,
                    }))
                  }
                />
                <span>Fit full poster (no crop)</span>
              </label>
            </div>

            <div>
              <label className={LABEL_CLASS}>Short Summary *</label>
              <textarea
                required
                rows={2}
                value={eventForm.about}
                onChange={(e) =>
                  setEventForm((prev) => ({ ...prev, about: e.target.value }))
                }
                placeholder="One-sentence summary shown on event cards"
                className={INPUT_CLASS}
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className={LABEL_CLASS}>Register Link</label>
                <input
                  type="url"
                  value={eventForm.link}
                  onChange={(e) =>
                    setEventForm((prev) => ({ ...prev, link: e.target.value }))
                  }
                  placeholder="https://..."
                  className={INPUT_CLASS}
                />
              </div>
              <div>
                <label className={LABEL_CLASS}>Instagram Post</label>
                <input
                  type="url"
                  value={eventForm.instagramPost}
                  onChange={(e) =>
                    setEventForm((prev) => ({
                      ...prev,
                      instagramPost: e.target.value,
                    }))
                  }
                  placeholder="https://www.instagram.com/p/..."
                  className={INPUT_CLASS}
                />
              </div>
            </div>

            <div className="border-t border-[#dfd7c7] pt-4 dark:border-[#2a2620]">
              <p className="mb-3 font-mono text-[10.5px] font-semibold tracking-[0.14em] text-[#7a7265] uppercase dark:text-[#9e9587]">
                Event Detail Page Info (Optional)
              </p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className={LABEL_CLASS} htmlFor="session-title">Session title</label>
                  <input
                    id="session-title"
                    value={eventForm.sessionTitle}
                    onChange={(e) =>
                      setEventForm((prev) => ({
                        ...prev,
                        sessionTitle: e.target.value,
                      }))
                    }
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>Schedule</label>
                  <input
                    value={eventForm.schedule}
                    onChange={(e) =>
                      setEventForm((prev) => ({
                        ...prev,
                        schedule: e.target.value,
                      }))
                    }
                    placeholder="Sunday, 6:00 PM IST"
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>Venue</label>
                  <input
                    value={eventForm.venue}
                    onChange={(e) =>
                      setEventForm((prev) => ({
                        ...prev,
                        venue: e.target.value,
                      }))
                    }
                    placeholder="HBTU Kanpur"
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>Format</label>
                  <input
                    value={eventForm.format}
                    onChange={(e) =>
                      setEventForm((prev) => ({
                        ...prev,
                        format: e.target.value,
                      }))
                    }
                    placeholder="In-Person Workshop"
                    className={INPUT_CLASS}
                  />
                </div>
                <div>
                  <label className={LABEL_CLASS}>Organizer</label>
                  <input
                    value={eventForm.organizer}
                    onChange={(e) =>
                      setEventForm((prev) => ({
                        ...prev,
                        organizer: e.target.value,
                      }))
                    }
                    placeholder="GDG on Campus HBTU"
                    className={INPUT_CLASS}
                  />
                </div>
              </div>

              <div className="mt-3">
                <label className={LABEL_CLASS}>
                  Full Description (blank line between paragraphs)
                </label>
                <textarea
                  rows={4}
                  value={eventForm.descriptionText}
                  onChange={(e) =>
                    setEventForm((prev) => ({
                      ...prev,
                      descriptionText: e.target.value,
                    }))
                  }
                  placeholder="Detailed description shown on /events/[slug]"
                  className={INPUT_CLASS}
                />
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="submit"
                disabled={busy || uploading}
                className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-[6px] bg-[#1e1c19] px-4 py-2.5 text-[12px] font-semibold tracking-[0.12em] text-[#f6f0e4] uppercase hover:bg-[#312d28] disabled:opacity-50 dark:bg-[#f3ede0] dark:text-[#131210] dark:hover:bg-[#e3dac7]"
              >
                <Check className="size-4" />
                <span>{editingEvent ? "Save Changes" : "Publish Event"}</span>
              </button>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="cursor-pointer rounded-[6px] border border-[#dcd4c3] px-4 py-2.5 text-[12px] font-semibold text-[#5c554b] hover:bg-[#ede5d4] dark:border-[#332e27] dark:text-[#9e9587] dark:hover:bg-[#26221d]"
              >
                Cancel
              </button>
            </div>
          </form>
        ) : null}

        {tab === "team" && teamFilter !== "archive" ? (
          <form onSubmit={handleSaveMember} className="space-y-5">
            <div>
              <label className={LABEL_CLASS}>Profile Photo</label>
              <ImageDropzone
                value={memberForm.image}
                uploading={uploading}
                previewShape="circle"
                hint="Auto-cropped to 256×256 WebP & stored in Cloudflare R2"
                onFile={(file) => void handleUpload(file, "team")}
                onUrlChange={(url) =>
                  setMemberForm((prev) => ({ ...prev, image: url }))
                }
              />
            </div>

            <div>
              <label className={LABEL_CLASS}>Group *</label>
              <select
                value={memberForm.category}
                onChange={(e) =>
                  setMemberForm((prev) => ({
                    ...prev,
                    category: e.target.value as TeamCategoryId,
                  }))
                }
                className={INPUT_CLASS}
              >
                <option value="leads">Leads</option>
                <option value="members">Team Members</option>
                <option value="design">Design Team</option>
              </select>
            </div>

            <div>
              <label className={LABEL_CLASS}>Full Name *</label>
              <input
                required
                value={memberForm.name}
                onChange={(e) =>
                  setMemberForm((prev) => ({ ...prev, name: e.target.value }))
                }
                placeholder="Jane Doe"
                className={INPUT_CLASS}
              />
            </div>

            <div>
              <label className={LABEL_CLASS}>Role or Branch *</label>
              <input
                required
                value={memberForm.subtitle}
                onChange={(e) =>
                  setMemberForm((prev) => ({
                    ...prev,
                    subtitle: e.target.value,
                  }))
                }
                placeholder="Web Development Lead or CSE'29"
                className={INPUT_CLASS}
              />
            </div>

            <div>
              <label className={LABEL_CLASS}>LinkedIn URL *</label>
              <input
                required
                type="url"
                value={memberForm.linkedinHref}
                onChange={(e) =>
                  setMemberForm((prev) => ({
                    ...prev,
                    linkedinHref: e.target.value,
                  }))
                }
                placeholder="https://www.linkedin.com/in/..."
                className={INPUT_CLASS}
              />
            </div>

            <div>
              <label className={LABEL_CLASS}>GDG Accent</label>
              <div className="flex items-center gap-2.5 pt-1">
                {GDG_ACCENTS.map((c) => (
                  <button
                    key={c.value}
                    type="button"
                    aria-label={c.label}
                    onClick={() =>
                      setMemberForm((prev) => ({
                        ...prev,
                        accentColor: c.value,
                      }))
                    }
                    style={{ backgroundColor: c.value }}
                    className={cn(
                      "size-7 cursor-pointer rounded-full border-2 transition-transform",
                      memberForm.accentColor === c.value
                        ? "scale-110 border-[#1e1c19] dark:border-[#f3ede0]"
                        : "border-transparent opacity-70 hover:opacity-100"
                    )}
                  />
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="submit"
                disabled={busy || uploading}
                className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-[6px] bg-[#1e1c19] px-4 py-2.5 text-[12px] font-semibold tracking-[0.12em] text-[#f6f0e4] uppercase hover:bg-[#312d28] disabled:opacity-50 dark:bg-[#f3ede0] dark:text-[#131210] dark:hover:bg-[#e3dac7]"
              >
                <Check className="size-4" />
                <span>{editingMember ? "Save Changes" : "Add Member"}</span>
              </button>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="cursor-pointer rounded-[6px] border border-[#dcd4c3] px-4 py-2.5 text-[12px] font-semibold text-[#5c554b] hover:bg-[#ede5d4] dark:border-[#332e27] dark:text-[#9e9587] dark:hover:bg-[#26221d]"
              >
                Cancel
              </button>
            </div>
          </form>
        ) : null}

        {tab === "team" && teamFilter === "archive" ? (
          <form onSubmit={handleSaveArchiveMember} className="space-y-5">
            <div>
              <label className={LABEL_CLASS}>Member Card Image *</label>
              <ImageDropzone
                value={archiveForm.image}
                uploading={uploading}
                hint="Auto-compressed to WebP & stored in Cloudflare R2"
                onFile={(file) => void handleUpload(file, "media", "archive")}
                onUrlChange={(url) =>
                  setArchiveForm((prev) => ({ ...prev, image: url }))
                }
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className={LABEL_CLASS}>Cohort / Term *</label>
                <input
                  required
                  value={archiveForm.cohort}
                  onChange={(e) =>
                    setArchiveForm((prev) => ({
                      ...prev,
                      cohort: e.target.value,
                    }))
                  }
                  placeholder="2025-26"
                  className={INPUT_CLASS}
                />
              </div>
              <div>
                <label className={LABEL_CLASS}>Branch *</label>
                <input
                  required
                  value={archiveForm.branch}
                  onChange={(e) =>
                    setArchiveForm((prev) => ({
                      ...prev,
                      branch: e.target.value,
                    }))
                  }
                  placeholder="CSE / IT / ET / EE"
                  className={INPUT_CLASS}
                />
              </div>
            </div>

            <div>
              <label className={LABEL_CLASS}>Full Name *</label>
              <input
                required
                value={archiveForm.name}
                onChange={(e) =>
                  setArchiveForm((prev) => ({ ...prev, name: e.target.value }))
                }
                placeholder="Prateek Srivastava"
                className={INPUT_CLASS}
              />
            </div>

            <div>
              <label className={LABEL_CLASS}>Role *</label>
              <input
                required
                value={archiveForm.role}
                onChange={(e) =>
                  setArchiveForm((prev) => ({ ...prev, role: e.target.value }))
                }
                placeholder="GDG Lead"
                className={INPUT_CLASS}
              />
            </div>

            <div>
              <label className={LABEL_CLASS}>LinkedIn URL *</label>
              <input
                required
                type="url"
                value={archiveForm.linkedinHref}
                onChange={(e) =>
                  setArchiveForm((prev) => ({
                    ...prev,
                    linkedinHref: e.target.value,
                  }))
                }
                placeholder="https://www.linkedin.com/in/..."
                className={INPUT_CLASS}
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="sm:col-span-2">
                <label className={LABEL_CLASS}>Instagram Post (optional)</label>
                <input
                  type="url"
                  value={archiveForm.announcementUrl}
                  onChange={(e) =>
                    setArchiveForm((prev) => ({
                      ...prev,
                      announcementUrl: e.target.value,
                    }))
                  }
                  placeholder="https://www.instagram.com/p/..."
                  className={INPUT_CLASS}
                />
              </div>
              <div>
                <label className={LABEL_CLASS}>Slide #</label>
                <input
                  type="number"
                  min={1}
                  value={archiveForm.slide}
                  onChange={(e) =>
                    setArchiveForm((prev) => ({
                      ...prev,
                      slide: e.target.value,
                    }))
                  }
                  placeholder="1"
                  className={INPUT_CLASS}
                />
              </div>
            </div>

            <div>
              <label className={LABEL_CLASS}>GDG Accent</label>
              <div className="flex items-center gap-2.5 pt-1">
                {GDG_ACCENTS.map((c) => (
                  <button
                    key={c.value}
                    type="button"
                    aria-label={c.label}
                    onClick={() =>
                      setArchiveForm((prev) => ({
                        ...prev,
                        accentColor: c.value,
                      }))
                    }
                    style={{ backgroundColor: c.value }}
                    className={cn(
                      "size-7 cursor-pointer rounded-full border-2 transition-transform",
                      archiveForm.accentColor === c.value
                        ? "scale-110 border-[#1e1c19] dark:border-[#f3ede0]"
                        : "border-transparent opacity-70 hover:opacity-100"
                    )}
                  />
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="submit"
                disabled={busy || uploading}
                className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-[6px] bg-[#1e1c19] px-4 py-2.5 text-[12px] font-semibold tracking-[0.12em] text-[#f6f0e4] uppercase hover:bg-[#312d28] disabled:opacity-50 dark:bg-[#f3ede0] dark:text-[#131210] dark:hover:bg-[#e3dac7]"
              >
                <Check className="size-4" />
                <span>
                  {editingArchive ? "Save Changes" : "Add Archive Member"}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="cursor-pointer rounded-[6px] border border-[#dcd4c3] px-4 py-2.5 text-[12px] font-semibold text-[#5c554b] hover:bg-[#ede5d4] dark:border-[#332e27] dark:text-[#9e9587] dark:hover:bg-[#26221d]"
              >
                Cancel
              </button>
            </div>
          </form>
        ) : null}

        {tab === "media" ? (
          <form onSubmit={handleSaveMedia} className="space-y-5">
            <div>
              <label className={LABEL_CLASS}>
                {editingMedia ? "Campus Photo *" : "Campus Photos (Single or Multiple) *"}
              </label>
              <ImageDropzone
                value={mediaForm.src}
                uploading={uploading}
                multiple={!editingMedia}
                hint={
                  uploadProgress ??
                  (editingMedia
                    ? "Auto-compressed to WebP (max 1400px) & stored in Cloudflare R2"
                    : "Select or drop 1 or many photos — auto-compressed to WebP & saved to R2")
                }
                onFile={(file) => void handleUpload(file, "media")}
                onMultipleFiles={(files) => void handleBatchMediaUpload(files)}
                onUrlChange={(url) =>
                  setMediaForm((prev) => ({ ...prev, src: url }))
                }
              />
            </div>

            <div>
              <label className={LABEL_CLASS}>Title *</label>
              <input
                required
                value={mediaForm.title}
                onChange={(e) =>
                  setMediaForm((prev) => ({ ...prev, title: e.target.value }))
                }
                placeholder="Campus Session"
                className={INPUT_CLASS}
              />
            </div>

            <div>
              <label className={LABEL_CLASS}>Subtitle</label>
              <input
                value={mediaForm.subtitle}
                onChange={(e) =>
                  setMediaForm((prev) => ({
                    ...prev,
                    subtitle: e.target.value,
                  }))
                }
                placeholder="DevFest Kanpur 2026"
                className={INPUT_CLASS}
              />
            </div>

            <div>
              <label className={LABEL_CLASS}>Alt Text</label>
              <input
                value={mediaForm.alt}
                onChange={(e) =>
                  setMediaForm((prev) => ({ ...prev, alt: e.target.value }))
                }
                placeholder="Describe the photo for accessibility"
                className={INPUT_CLASS}
              />
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="submit"
                disabled={busy || uploading}
                className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-[6px] bg-[#1e1c19] px-4 py-2.5 text-[12px] font-semibold tracking-[0.12em] text-[#f6f0e4] uppercase hover:bg-[#312d28] disabled:opacity-50 dark:bg-[#f3ede0] dark:text-[#131210] dark:hover:bg-[#e3dac7]"
              >
                <Check className="size-4" />
                <span>{editingMedia ? "Save Changes" : "Add to Gallery"}</span>
              </button>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="cursor-pointer rounded-[6px] border border-[#dcd4c3] px-4 py-2.5 text-[12px] font-semibold text-[#5c554b] hover:bg-[#ede5d4] dark:border-[#332e27] dark:text-[#9e9587] dark:hover:bg-[#26221d]"
              >
                Cancel
              </button>
            </div>
          </form>
        ) : null}
      </SlideDrawer>

      {toast ? (
        <div
          className={cn(
            "fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-[8px] border px-4 py-3 text-[13px] font-semibold shadow-xl",
            toast.type === "ok"
              ? "border-[#34a853]/40 bg-[#f9f5ec] text-[#1d6e34] dark:bg-[#1b1916] dark:text-[#6fe08b]"
              : "border-[#ea4335]/40 bg-[#f9f5ec] text-[#b3261e] dark:bg-[#1b1916] dark:text-[#ff8a80]"
          )}
        >
          <span>{toast.text}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Dismiss"
          >
            <X className="size-3.5" />
          </button>
        </div>
      ) : null}
    </section>
  );
}
