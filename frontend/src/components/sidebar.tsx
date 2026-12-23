"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Icon, type IconName } from "./icons";

const navigation: {
  label: string;
  icon: IconName;
  href: string;
  id: "dashboard" | "library" | "workspace" | "upload";
}[] = [
  { label: "Overview", icon: "dashboard", href: "/", id: "dashboard" },
  { label: "Research Library", icon: "library", href: "/#library", id: "library" },
  { label: "AI Workspace", icon: "workspace", href: "/workspace", id: "workspace" },
  { label: "Upload Documents", icon: "upload", href: "/#upload", id: "upload" },
];

export function Sidebar({
  active = "dashboard",
}: {
  active?: "dashboard" | "library" | "workspace" | "upload";
}) {
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const sidebarRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    const menuButton = menuButtonRef.current;
    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const handleDesktopChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };
    const handleTab = (event: KeyboardEvent) => {
      if (event.key !== "Tab" || !sidebarRef.current) return;
      const focusable = sidebarRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };

    window.addEventListener("keydown", handleEscape);
    window.addEventListener("keydown", handleTab);
    desktopQuery.addEventListener("change", handleDesktopChange);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleEscape);
      window.removeEventListener("keydown", handleTab);
      desktopQuery.removeEventListener("change", handleDesktopChange);
      menuButton?.focus();
    };
  }, [open]);

  const closeDrawer = () => setOpen(false);

  return (
    <>
      <button
        ref={menuButtonRef}
        type="button"
        aria-label="Open navigation"
        aria-controls="main-navigation"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className="fixed left-4 top-4 z-40 grid size-11 place-items-center border border-[#d8d2c7] bg-white text-[#1f6b4f] shadow-[0_8px_24px_rgba(60,53,43,.10)] lg:hidden"
      >
        <Icon name="menu" className="size-5" />
      </button>

      {open && (
        <button
          type="button"
          aria-label="Close navigation"
          tabIndex={-1}
          onClick={closeDrawer}
          className="fixed inset-0 z-40 bg-[#26322d]/35 backdrop-blur-[2px] lg:hidden"
        />
      )}

      <aside
        ref={sidebarRef}
        id="main-navigation"
        role={open ? "dialog" : undefined}
        aria-modal={open ? true : undefined}
        aria-label="Main navigation"
        className={`sidebar-scroll fixed inset-y-0 left-0 z-50 h-screen h-dvh w-[248px] overflow-y-auto overscroll-contain border-r border-[#d8d2c7] bg-[#efebe2] transition-[transform,visibility] duration-300 lg:visible lg:translate-x-0 ${
          open
            ? "visible translate-x-0"
            : "invisible -translate-x-full lg:pointer-events-auto"
        }`}
      >
        <div className="flex min-h-full flex-col px-5 py-6">
          <div className="sticky top-0 z-10 -mx-5 -mt-6 flex items-center justify-between bg-[#efebe2]/95 px-6 py-6 backdrop-blur-md">
            <Link href="/" className="flex items-center gap-3">
              <div className="grid size-9 place-items-center bg-[#1f6b4f] text-white">
                <Icon name="sparkles" className="size-4" />
              </div>
              <div>
                <p className="font-serif text-[17px] font-semibold tracking-tight text-[#1f2925]">
                  EduResearch
                </p>
                <p className="text-[9px] font-semibold uppercase tracking-[0.26em] text-[#aa7c32]">
                  Academic AI
                </p>
              </div>
            </Link>
            <button
              ref={closeButtonRef}
              type="button"
              aria-label="Close navigation"
              onClick={closeDrawer}
              className="grid size-9 place-items-center text-[#6f756f] hover:bg-[#e2ddd3] hover:text-[#26322d] lg:hidden"
            >
              <Icon name="close" className="size-5" />
            </button>
          </div>

          <nav aria-label="Primary" className="mt-8 shrink-0">
            <p className="mb-4 px-3 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#989b95]">
              Research space
            </p>
            <div className="space-y-1">
              {navigation.map((item) => (
                <a
                  key={item.label}
                  onClick={closeDrawer}
                  aria-current={active === item.id ? "page" : undefined}
                  href={item.href}
                  className={`group flex items-center gap-3 border-l-2 px-3 py-3 text-sm transition ${
                    active === item.id
                      ? "border-[#1f6b4f] bg-white/70 font-semibold text-[#1f6b4f]"
                      : "border-transparent text-[#6f756f] hover:border-[#aa7c32]/50 hover:bg-white/50 hover:text-[#26322d]"
                  }`}
                >
                  <Icon name={item.icon} className="size-4" />
                  {item.label}
                </a>
              ))}
            </div>
          </nav>

          <div className="mt-auto shrink-0 pt-12">
            <div className="border-y border-[#d8d2c7] py-5">
              <div className="flex items-center gap-2 text-[#1f6b4f]">
                <Icon name="sparkles" className="size-4" />
                <p className="text-xs font-semibold">Research assistant</p>
              </div>
              <p className="mt-2 text-xs leading-5 text-[#7c817d]">
                A focused environment for reading, comparing and citing.
              </p>
            </div>

            <div className="space-y-1 py-4">
              <a href="#" onClick={closeDrawer} className="flex items-center gap-3 px-3 py-2.5 text-sm text-[#6f756f] hover:text-[#26322d]">
                <Icon name="settings" className="size-4" />
                Settings
              </a>
              <a href="#" onClick={closeDrawer} className="flex items-center gap-3 px-3 py-2.5 text-sm text-[#6f756f] hover:text-[#26322d]">
                <Icon name="help" className="size-4" />
                Help &amp; Support
              </a>
            </div>

            <div className="flex items-center gap-3 border-t border-[#d8d2c7] px-2 pt-5">
              <div className="grid size-9 place-items-center rounded-full bg-[#aa7c32] text-xs font-bold text-white">
                DP
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#26322d]">Demo profile</p>
                <p className="truncate text-xs text-[#89918c]">Researcher</p>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
