import {
  ArrowRight,
  Bell,
  BookOpen,
  BrainCircuit,
  ChevronRight,
  CircleHelp,
  Clock3,
  FileText,
  Link2,
  LayoutDashboard,
  Library,
  Menu,
  PanelsTopLeft,
  Plus,
  Search,
  Send,
  Settings,
  Sparkles,
  UploadCloud,
  UserRound,
  X,
  type LucideIcon,
  type LucideProps,
} from "lucide-react";

export type IconName =
  | "dashboard"
  | "library"
  | "workspace"
  | "upload"
  | "settings"
  | "help"
  | "search"
  | "bell"
  | "menu"
  | "close"
  | "arrow"
  | "file"
  | "sparkles"
  | "book"
  | "clock"
  | "plus"
  | "chevron"
  | "brain"
  | "link"
  | "send"
  | "profile";

type IconProps = LucideProps & {
  name: IconName;
};

const icons: Record<IconName, LucideIcon> = {
  dashboard: LayoutDashboard,
  library: Library,
  workspace: PanelsTopLeft,
  upload: UploadCloud,
  settings: Settings,
  help: CircleHelp,
  search: Search,
  bell: Bell,
  menu: Menu,
  close: X,
  arrow: ArrowRight,
  file: FileText,
  sparkles: Sparkles,
  book: BookOpen,
  clock: Clock3,
  plus: Plus,
  chevron: ChevronRight,
  brain: BrainCircuit,
  link: Link2,
  send: Send,
  profile: UserRound,
};

export function Icon({ name, ...props }: IconProps) {
  const Component = icons[name];

  return <Component aria-hidden="true" strokeWidth={1.75} {...props} />;
}
