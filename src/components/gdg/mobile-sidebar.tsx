"use client";

import Link from "next/link";
import { ArrowUpRight, X } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
  useSidebar,
} from "@/components/ui/sidebar";
import { GdgLogo } from "@/components/gdg/gdg-logo";
import { SocialLinks } from "@/components/gdg/social-links";
import { ThemeToggle } from "@/components/gdg/theme-toggle";
import { NAV_ITEMS } from "@/lib/navigation";

export function MobileSidebar() {
  const { setOpenMobile } = useSidebar();

  const handleNavigate = () => {
    setOpenMobile(false);
  };

  return (
    <Sidebar
      side="right"
      collapsible="offcanvas"
      className="border-l border-sidebar-border bg-sidebar text-sidebar-foreground md:hidden"
    >
      <SidebarHeader className="gap-0 p-0">
        <div
          className="h-[2px] w-full"
          style={{
            background:
              "linear-gradient(90deg, #4285f4 0%, #ea4335 35%, #fbbc05 68%, #34a853 100%)",
          }}
          aria-hidden="true"
        />
        <div className="flex items-center justify-between px-5 py-4">
          <GdgLogo />
          <button
            type="button"
            onClick={() => setOpenMobile(false)}
            aria-label="Close navigation menu"
            className="inline-flex size-9 items-center justify-center rounded-[2px] border border-sidebar-border bg-card text-foreground transition-colors hover:bg-sidebar-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4285f4]"
          >
            <X className="size-4" />
          </button>
        </div>
      </SidebarHeader>

      <SidebarSeparator className="mx-0 bg-sidebar-border" />

      <SidebarContent className="bg-sidebar px-3 py-5">
        <SidebarGroup className="p-0">
          <SidebarGroupLabel className="px-3 pb-2 text-[10px] font-semibold tracking-[0.18em] text-muted-foreground uppercase">
            Navigation
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="gap-1">
              {NAV_ITEMS.map((item) => (
                <SidebarMenuItem key={item.id}>
                  <SidebarMenuButton
                    size="lg"
                    render={<Link href={item.href} onClick={handleNavigate} />}
                    className="h-11 rounded-[2px] border border-transparent px-3 text-[12px] font-semibold tracking-[0.14em] text-foreground transition-colors hover:border-sidebar-border hover:bg-card"
                  >
                    <span
                      className="size-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: item.accentColor }}
                      aria-hidden="true"
                    />
                    <span className="flex-1">{item.label}</span>
                    <ArrowUpRight className="size-3.5 text-muted-foreground" />
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarSeparator className="mx-0 bg-sidebar-border" />

      <SidebarFooter className="gap-3 bg-sidebar p-5">
        <ThemeToggle showLabel className="w-full" />
        <SocialLinks
          onClick={handleNavigate}
          className="mx-auto"
        />
        <p className="text-[10.5px] leading-relaxed tracking-[0.04em] text-muted-foreground">
          Harcourt Butler Technical University
          <br />
          Kanpur, Uttar Pradesh
        </p>
      </SidebarFooter>
    </Sidebar>
  );
}
