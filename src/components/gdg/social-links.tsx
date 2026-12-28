/* From Uiverse.io by Praashoo7 - https://uiverse.io/Praashoo7/smooth-crab-52
   MIT License, Copyright (c) Praashoo7 (Prashant) */
"use client";

import { useState } from "react";
import { SOCIALS } from "@/lib/socials";
import { cn } from "@/lib/utils";
import styles from "./social-links.module.css";

const icons = {
  whatsapp: <> <path d="M4 17a10 10 0 1 1 3.2 3.2L2 22z"/><path fill="currentColor" stroke="none" d="M8 6.5q-3 2-.5 6t7.5 5q3 0 3-3l-3-1.6-1.4 1.5q-3-1.4-4-4l1.2-1.2-1.4-3.2Z"/> </>,
  linkedin: <> <g fill="currentColor" stroke="none"><circle cx="5" cy="5" r="2.2"/><path d="M3 9h4v12H3zm6.5 0h3.8v1.7C15 8 21 7.6 21 14v7h-4v-6.4c0-3.6-3.6-3.4-3.6 0V21H9.5Z"/></g> </>,
  instagram: <> <rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="17.7" cy="6.4" r="1.2" fill="currentColor" stroke="none"/> </>,
};

type SocialLinksProps = {
  readonly compact?: boolean;
  readonly className?: string;
  readonly onClick?: () => void;
};

export function SocialLinks({ compact, className, onClick }: SocialLinksProps) {
  const [open, setOpen] = useState(false);

  return (
    <div
      role="group"
      aria-label="GDG HBTU social links"
      className={cn(styles.links, compact && styles.compact, open && styles.open, className)}
      onPointerEnter={(e) => { if (e.pointerType === "mouse") setOpen(true); }}
      onPointerLeave={(e) => { if (e.pointerType === "mouse") setOpen(false); }}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}
      onKeyDown={(e) => { if (e.key === "Escape") setOpen(false); }}
    >
      {SOCIALS.map(({ label, brand, href }) => (
        <a key={brand} className={styles.social} data-brand={brand}
          title={label} aria-label={label} href={href}
          target="_blank" rel="noopener noreferrer" onClick={onClick}>
          <svg viewBox="0 0 24 24" width="30" height="30" fill="none"
            stroke="currentColor" strokeWidth="2" aria-hidden="true">
            {icons[brand]}
          </svg>
        </a>
      ))}
      <button type="button" className={styles.prompt} tabIndex={-1}
        aria-expanded={open} onClick={(e) => {
          e.currentTarget.focus({ preventScroll: true });
          setOpen(true);
        }}>
        <span>Hover</span> for socials
      </button>
    </div>
  );
}
