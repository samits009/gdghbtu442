"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type AccordionGalleryItem = {
  readonly id: string;
  readonly image: string;
  readonly label: string;
  readonly subtitle?: string;
  readonly meta?: string;
  readonly description?: string;
  readonly href?: string;
  readonly accentColor?: string;
  readonly alt?: string;
  readonly poster?: boolean;
  readonly registerHref?: string;
};

type AccordionGalleryProps = {
  readonly items: readonly AccordionGalleryItem[];
  readonly defaultIndex?: number;
  readonly grayscale?: boolean;
  readonly trigger?: "hover" | "click";
  readonly className?: string;
};

export function AccordionGallery({
  items,
  defaultIndex = 0,
  grayscale = true,
  trigger = "hover",
  className,
}: AccordionGalleryProps) {
  const safeDefault = Math.min(Math.max(0, defaultIndex), Math.max(0, items.length - 1));
  const [activeIndex, setActiveIndex] = useState<number>(safeDefault);

  return (
    <div
      className={cn(
        "flex flex-col gap-2.5 md:h-[460px] md:flex-row md:gap-3",
        className
      )}
      style={{ perspective: "1200px" }}
    >
      {items.map((item, index) => {
        const isActive = index === activeIndex;
        const accent = item.accentColor ?? "#4285f4";
        const tiltDeg = isActive ? 0 : index < activeIndex ? 5 : -5;

        return (
          <div
            key={item.id}
            role="button"
            tabIndex={0}
            aria-expanded={isActive}
            onClick={() => setActiveIndex(index)}
            onMouseEnter={
              trigger === "hover" ? () => setActiveIndex(index) : undefined
            }
            onFocus={() => setActiveIndex(index)}
            onKeyDown={(event) => {
              if (event.target !== event.currentTarget) return;
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                setActiveIndex(index);
              }
            }}
            style={{
              transform: `rotateY(${tiltDeg}deg)`,
              transition:
                "flex-grow 580ms cubic-bezier(0.22, 1, 0.36, 1), height 480ms cubic-bezier(0.22, 1, 0.36, 1), transform 580ms cubic-bezier(0.22, 1, 0.36, 1), border-color 300ms ease",
            }}
            className={cn(
              "group relative cursor-pointer overflow-hidden rounded-[6px] border bg-[#211e1a] outline-none focus-visible:ring-2 focus-visible:ring-[#4285f4] focus-visible:ring-offset-2 focus-visible:ring-offset-background",
              item.poster && isActive && "flex flex-col min-h-[410px] md:min-h-0",
              isActive
                ? "h-[310px] border-[#b8ae9c] shadow-[0_14px_32px_rgba(38,30,18,0.14)] md:h-full md:flex-[4.2] dark:border-[#4c453a] dark:shadow-[0_16px_36px_rgba(0,0,0,0.5)]"
                : "h-[68px] border-[#dcd4c3] md:h-full md:flex-1 dark:border-[#2e2a24]"
            )}
          >
            <div className={item.poster && isActive ? "relative min-h-0 flex-1 bg-white" : "absolute inset-0"}>
              <Image
                src={item.image}
                alt={item.alt ?? item.label}
                fill
                sizes="(max-width: 768px) 100vw, 55vw"
                className={cn(
                  "transition-all duration-700 ease-out",
                  item.poster && isActive ? "object-contain" : "object-cover",
                  isActive
                    ? "scale-100 opacity-100 grayscale-0"
                    : cn(
                        "scale-110 opacity-75",
                        grayscale ? "grayscale-[75%]" : "grayscale-0"
                      )
                )}
              />
            </div>

            <div
              className={cn(
                item.poster && isActive && "hidden",
                "pointer-events-none absolute inset-0 transition-opacity duration-500",
                isActive
                  ? "bg-gradient-to-t from-[#161310]/92 via-[#161310]/38 to-[#161310]/10 opacity-100"
                  : "bg-[#1a1714]/55 opacity-100 group-hover:bg-[#1a1714]/40"
              )}
              aria-hidden="true"
            />

            <div
              className={cn(
                "pointer-events-none absolute inset-0 flex items-center justify-between px-4 transition-opacity duration-300 md:flex-col md:justify-end md:px-0 md:pb-6",
                isActive ? "opacity-0" : "opacity-100"
              )}
            >
              <span
                className="size-2 shrink-0 rounded-full md:mb-3"
                style={{ backgroundColor: accent }}
                aria-hidden="true"
              />
              <span className="truncate text-[12px] font-semibold tracking-[0.06em] text-[#f6f0e4]/95 md:max-h-[260px] md:[writing-mode:vertical-rl] md:rotate-180">
                {item.label}
              </span>
              {item.meta ? (
                <span className="ml-3 shrink-0 font-mono text-[10.5px] text-[#f6f0e4]/75 md:hidden">
                  {item.meta}
                </span>
              ) : null}
            </div>

            <div
              className={cn(
                "flex flex-col justify-end p-5 transition-all duration-500 sm:p-6",
                item.poster && isActive ? "shrink-0 translate-none!" : "absolute inset-x-0 bottom-0",
                isActive
                  ? "translate-y-0 opacity-100 delay-100"
                  : "pointer-events-none translate-y-4 opacity-0"
              )}
            >
              <div className="mb-2.5 flex flex-wrap items-center gap-2">
                <span
                  className="inline-block h-[3px] w-7 rounded-full"
                  style={{ backgroundColor: accent }}
                  aria-hidden="true"
                />
                {item.subtitle ? (
                  <span className="rounded-[2px] border border-[#f6f0e4]/25 bg-[#1e1c19]/65 px-2 py-0.5 text-[10px] font-semibold tracking-[0.12em] text-[#f6f0e4] uppercase backdrop-blur-xs">
                    {item.subtitle}
                  </span>
                ) : null}
                {item.meta ? (
                  <span className="font-mono text-[11px] text-[#e7dfd0]">
                    {item.meta}
                  </span>
                ) : null}
              </div>

              <h3 className="max-w-[34ch] text-[18px] font-bold leading-snug text-[#faf6ee] sm:text-[21px]">
                {item.label}
              </h3>

              {item.description ? (
                <p className="mt-1.5 max-w-[46ch] text-[13px] leading-relaxed text-[#e5ddd0]/90 sm:text-[13.5px]">
                  {item.description}
                </p>
              ) : null}

              {item.href ? (
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.href.startsWith("/") ? (
                    <Link
                      href={item.href}
                      onClick={(event) => event.stopPropagation()}
                      className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#f6f0e4]/30 bg-[#f6f0e4]/12 px-3 py-1.5 text-[11px] font-semibold tracking-[0.1em] text-[#faf6ee] uppercase transition-colors hover:bg-[#f6f0e4] hover:text-[#1e1c19]"
                    >
                      {item.poster && isActive && <span aria-hidden="true" className="absolute inset-0" />}
                      <span>Event Details</span>
                      <ArrowUpRight className="size-3.5" />
                    </Link>
                  ) : (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(event) => event.stopPropagation()}
                      className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#f6f0e4]/30 bg-[#f6f0e4]/12 px-3 py-1.5 text-[11px] font-semibold tracking-[0.1em] text-[#faf6ee] uppercase backdrop-blur-xs transition-colors hover:bg-[#f6f0e4] hover:text-[#1e1c19]"
                    >
                      <span>Event Details</span>
                      <ArrowUpRight className="size-3.5" />
                    </a>
                  )}
                  {isActive && item.registerHref && (
                    <a
                      href={item.registerHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(event) => event.stopPropagation()}
                      className="relative inline-flex items-center gap-1 rounded-[2px] bg-[#f6f0e4] px-3 py-1.5 text-[11px] font-semibold uppercase text-[#1e1c19] hover:bg-white"
                    >
                      Register Now <ArrowUpRight className="size-3.5" />
                    </a>
                  )}
                </div>
              ) : null}
            </div>
          </div>
        );
      })}
    </div>
  );
}
