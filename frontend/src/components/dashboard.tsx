import { Icon } from "./icons";

export function ResearchOverview() {
  return (
    <section className="border-b border-[#d8d2c7] pb-10 sm:pb-14">
      <div className="grid gap-10 lg:grid-cols-[1fr_310px] lg:items-end">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#1f6b4f]">
            Academic research intelligence
          </p>
          <h1 className="mt-5 max-w-4xl font-serif text-[42px] font-semibold leading-[1.04] tracking-[-0.035em] text-[#1f2925] sm:text-[58px]">
            Read deeply. Connect ideas. Build an evidence trail.
          </h1>
          <p className="mt-6 max-w-2xl text-sm leading-7 text-[#66716c] sm:text-base">
            A calm research workspace for examining sources, comparing
            arguments, and shaping well-grounded academic questions.
          </p>
        </div>
        <div className="border-l-2 border-[#aa7c32] pl-6">
          <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#969991]">
            Current research direction
          </p>
          <p className="mt-4 font-serif text-lg leading-7 text-[#26322d]">
            How attention-based models shape scientific discovery workflows.
          </p>
          <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#1f6b4f]">
            Demo research thread
          </p>
        </div>
      </div>
    </section>
  );
}

export function ResearchActivity() {
  return (
    <section className="grid min-w-0 gap-10 border-b border-[#d8d2c7] py-10 sm:py-14 lg:grid-cols-[1.15fr_.85fr]">
      <div>
        <div className="flex items-end justify-between border-b border-[#d8d2c7] pb-4">
          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#1f6b4f]">
              Research activity
            </p>
            <h2 className="mt-2 font-serif text-2xl font-semibold text-[#26322d]">
              Continue the thread
            </h2>
          </div>
          <span className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#969991]">
            Demo
          </span>
        </div>
        <div>
          <button type="button" className="group flex w-full gap-4 border-b border-[#ded9cf] py-5 text-left transition hover:bg-white/60">
            <div className="grid size-10 shrink-0 place-items-center border border-[#b9cec1] bg-[#edf4ef] text-[#1f6b4f] transition group-hover:bg-[#1f6b4f] group-hover:text-white">
              <Icon name="brain" className="size-4" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#26322d]">
                Compare methods across the selected sources
              </p>
              <p className="mt-1 text-xs leading-5 text-[#7c817d]">
                Evaluate methodological differences in a source-grounded thread.
              </p>
            </div>
          </button>
          <button type="button" className="group flex w-full gap-4 border-b border-[#ded9cf] py-5 text-left transition hover:bg-white/60">
            <div className="grid size-10 shrink-0 place-items-center border border-[#d4c49f] bg-[#f5efe1] text-[#aa7c32] transition group-hover:bg-[#aa7c32] group-hover:text-white">
              <Icon name="link" className="size-4" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#26322d]">
                Trace a claim to its original citation
              </p>
              <p className="mt-1 text-xs leading-5 text-[#7c817d]">
                Follow a claim through its evidence and source context.
              </p>
            </div>
          </button>
        </div>
      </div>

      <aside className="relative overflow-hidden border border-[#d8d2c7] bg-white p-6 shadow-[0_16px_45px_rgba(60,53,43,.08)] sm:p-8">
        <div className="absolute inset-y-0 left-0 w-1 bg-[#1f6b4f]" />
        <div className="flex items-center gap-2 text-[#1f6b4f]">
          <Icon name="sparkles" className="size-4" />
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em]">
            AI research assistant
          </p>
        </div>
        <p className="mt-5 font-serif text-2xl leading-8 text-[#26322d]">
          Begin with a question. Leave with a traceable argument.
        </p>
        <p className="mt-4 text-sm leading-6 text-[#7c817d]">
          Conversation, document context, and citations remain connected in
          the research workspace.
        </p>
        <a
          href="/workspace"
          className="mt-7 inline-flex items-center gap-2 border-b border-[#1f6b4f] pb-1 text-xs font-semibold text-[#1f6b4f] transition hover:border-[#aa7c32] hover:text-[#aa7c32]"
        >
          Open research workspace
          <Icon name="arrow" className="size-4" />
        </a>
      </aside>
    </section>
  );
}

export function DocumentUpload() {
  return (
    <section
      id="upload"
      className="scroll-mt-24 border-b border-[#d8d2c7] py-10 sm:py-14"
    >
      <div className="grid gap-8 lg:grid-cols-[.72fr_1.28fr] lg:items-center">
        <div>
          <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#1f6b4f]">
            Knowledge base
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#26322d]">
            Bring source material into focus.
          </h2>
          <p className="mt-4 max-w-md text-sm leading-6 text-[#7c817d]">
            Add PDFs or text documents to prepare a research context. This
            interface does not send files to a backend.
          </p>
        </div>
        <label className="group flex min-h-[220px] cursor-pointer items-center gap-5 border border-dashed border-[#abb6ae] bg-[#fdfbf7] px-5 py-8 transition hover:border-[#1f6b4f] hover:bg-[#f5f8f5] sm:px-8">
          <input
            type="file"
            multiple
            accept=".pdf,.doc,.docx,.txt"
            className="sr-only"
          />
          <div className="grid size-14 shrink-0 place-items-center border border-[#b9cec1] bg-[#edf4ef] text-[#1f6b4f] transition group-hover:-translate-y-1 group-hover:bg-[#1f6b4f] group-hover:text-white">
            <Icon name="upload" className="size-6" />
          </div>
          <div>
            <p className="text-sm font-semibold text-[#26322d]">
              Drop documents here or <span className="text-[#1f6b4f]">browse</span>
            </p>
            <p className="mt-2 text-xs leading-5 text-[#89918c]">
              PDF, DOCX or TXT · Up to 25 MB per file
            </p>
          </div>
        </label>
      </div>
    </section>
  );
}

export type ResearchPaper = {
  title: string;
  authors: string;
  category: string;
  status: "Analyzed" | "Processing";
};

export function RecentPapers({ papers }: { papers: ResearchPaper[] }) {
  return (
    <section id="library" className="scroll-mt-24 py-10 sm:py-14">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#1f6b4f]">
            Document library
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#26322d]">
            Recent papers
          </h2>
          <p className="mt-2 text-sm text-[#89918c]">
            Illustrative demo documents for the interface.
          </p>
        </div>
        <span className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#969991]">
          Demo library
        </span>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {papers.map((paper, index) => (
          <article
            key={paper.title}
            className="group relative flex min-h-[225px] flex-col border border-[#d8d2c7] bg-white p-5 shadow-[0_8px_28px_rgba(60,53,43,.05)] transition duration-300 hover:-translate-y-1 hover:border-[#b6c3ba] hover:shadow-[0_18px_38px_rgba(60,53,43,.10)] sm:p-6"
          >
            <div className="flex items-start justify-between">
              <div className="grid size-10 place-items-center border border-[#d4c49f] bg-[#f5efe1] text-[#aa7c32]">
                <Icon name="file" className="size-4" />
              </div>
              <span className="font-serif text-sm italic text-[#b0b1ac]">
                0{index + 1}
              </span>
            </div>
            <h3 className="mt-6 font-serif text-lg font-semibold leading-6 text-[#26322d]">
              {paper.title}
            </h3>
            <p className="mt-2 text-xs leading-5 text-[#89918c]">
              {paper.authors}
            </p>
            <div className="mt-auto flex items-end justify-between pt-6">
              <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#6f756f]">
                {paper.category}
              </span>
              <span
                className={`text-[10px] font-semibold ${
                  paper.status === "Analyzed"
                    ? "text-[#1f6b4f]"
                    : "text-[#aa7c32]"
                }`}
              >
                {paper.status}
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
