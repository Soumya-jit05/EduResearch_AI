import { AppShell } from "@/components/app-shell";
import {
  DocumentUpload,
  RecentPapers,
  ResearchActivity,
  ResearchOverview,
  type ResearchPaper,
} from "@/components/dashboard";

const demoPapers: ResearchPaper[] = [
  {
    title: "Attention Is All You Need",
    authors: "A. Vaswani, N. Shazeer, N. Parmar",
    category: "Machine learning",
    status: "Analyzed",
  },
  {
    title: "BERT: Pre-training of Deep Bidirectional Transformers",
    authors: "J. Devlin, M. Chang, K. Lee",
    category: "Natural language",
    status: "Analyzed",
  },
  {
    title: "A Survey of Deep Learning for Scientific Discovery",
    authors: "L. Chen, R. Martinez, S. Patel",
    category: "Research methods",
    status: "Processing",
  },
];

export default function Home() {
  return (
    <AppShell
      active="dashboard"
      title="Research overview"
      description="Your academic research workspace"
    >
      <div className="mx-auto w-full max-w-[1280px] px-4 py-8 sm:px-8 lg:px-10 lg:py-12">
        <ResearchOverview />
        <ResearchActivity />
        <DocumentUpload />
        <RecentPapers papers={demoPapers} />
      </div>
    </AppShell>
  );
}
