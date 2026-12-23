import type { ReactNode } from "react";
import { Icon } from "./icons";
import { Sidebar } from "./sidebar";
import { ThemeToggle } from "./theme-toggle";

export function AppHeader({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-[#d8d2c7] bg-[#f7f4ed]/95 px-4 backdrop-blur-xl sm:px-8 lg:px-10">
      <div className="ml-14 min-w-0 lg:ml-0">
        <p className="truncate text-sm font-semibold text-[#1f2925]">{title}</p>
        <p className="mt-0.5 hidden text-xs text-[#7c817d] sm:block">
          {description}
        </p>
      </div>
      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        <label className="hidden items-center gap-2 border-b border-[#bbb7ae] px-1 py-2 sm:flex">
          <Icon name="search" className="size-4 text-[#89918c]" />
          <input
            aria-label="Search research"
            placeholder="Search the library..."
            className="w-36 bg-transparent text-xs text-[#26322d] outline-none placeholder:text-[#9a9c97] md:w-52"
          />
        </label>
        <button
          type="button"
          aria-label="Notifications"
          className="relative grid size-10 place-items-center border border-[#d8d2c7] bg-white text-[#52615b] transition hover:border-[#9aab9e] hover:text-[#1f6b4f]"
        >
          <Icon name="bell" className="size-4" />
          <span className="absolute right-2.5 top-2.5 size-1.5 rounded-full bg-[#aa7c32]" />
        </button>
        <ThemeToggle />
        <div className="hidden items-center gap-2 border-l border-[#d8d2c7] pl-3 md:flex">
          <div className="grid size-9 place-items-center rounded-full bg-[#1f6b4f] text-[10px] font-bold text-white">
            DP
          </div>
          <div>
            <p className="text-xs font-semibold text-[#26322d]">Demo profile</p>
            <p className="text-[10px] text-[#89918c]">Researcher</p>
          </div>
        </div>
      </div>
    </header>
  );
}

export function AppShell({
  active,
  title,
  description,
  children,
}: {
  active: "dashboard" | "library" | "workspace" | "upload";
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f7f4ed] text-[#26322d]">
      <Sidebar active={active} />
      <main className="min-w-0 min-h-screen lg:ml-[248px]">
        <AppHeader title={title} description={description} />
        {children}
      </main>
    </div>
  );
}
