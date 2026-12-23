import { Icon } from "./icons";

const demoDocuments = [
  { title: "Attention Is All You Need", detail: "PDF · 15 pages" },
  { title: "Scientific Discovery Survey", detail: "PDF · 28 pages" },
];

const demoCitations = [
  {
    index: "[1]",
    source: "Attention Is All You Need",
    excerpt: "The Transformer relies entirely on attention mechanisms...",
  },
  {
    index: "[2]",
    source: "Scientific Discovery Survey",
    excerpt: "AI-assisted discovery requires traceable evidence chains...",
  },
];

export function ResearchWorkspace() {
  return (
    <div className="mx-auto w-full max-w-[1480px] px-4 py-7 sm:px-8 lg:px-10 lg:py-10">
      <div className="mb-8 flex flex-col gap-5 border-b border-[#d8d2c7] pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#1f6b4f]">
            AI research workspace
          </p>
          <h1 className="mt-3 font-serif text-[38px] font-semibold leading-tight tracking-tight text-[#26322d] sm:text-[46px]">
            Investigate with sources in view.
          </h1>
          <p className="mt-3 text-sm text-[#89918c]">
            Demo interface · Conversation, context and citations stay connected.
          </p>
        </div>
        <span className="w-fit border border-[#d8d2c7] bg-white px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#6f756f]">
          Demo workspace
        </span>
      </div>

      <div className="grid min-w-0 gap-6 xl:grid-cols-[minmax(0,1fr)_300px]">
        <section className="min-w-0 overflow-hidden border border-[#d8d2c7] bg-white shadow-[0_12px_36px_rgba(60,53,43,.06)]">
          <div className="flex items-center justify-between border-b border-[#d8d2c7] px-5 py-4 sm:px-7">
            <div>
              <p className="text-sm font-semibold text-[#26322d]">Research conversation</p>
              <p className="mt-1 text-xs text-[#89918c]">Demo thread</p>
            </div>
            <div className="flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#1f6b4f]">
              <span className="size-1.5 rounded-full bg-[#1f6b4f]" />
              Context active
            </div>
          </div>

          <div className="min-h-[430px] space-y-8 px-5 py-8 sm:px-8">
            <div className="flex justify-end">
              <div className="max-w-[88%] border-l-2 border-[#aa7c32] bg-[#f5efe1] px-5 py-4">
                <p className="text-sm leading-6 text-[#26322d]">
                  What methodological shift enables transformer models to
                  support scientific discovery?
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="grid size-9 shrink-0 place-items-center border border-[#b9cec1] bg-[#edf4ef] text-[#1f6b4f]">
                <Icon name="brain" className="size-4" />
              </div>
              <div className="max-w-[92%]">
                <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#1f6b4f]">
                  Research assistant
                </p>
                <p className="mt-4 text-sm leading-7 text-[#52615b]">
                  The key shift is the move from recurrence to attention-based
                  representation. This allows the model to relate distant
                  concepts within a sequence and can support broader pattern
                  discovery across scientific text.
                </p>
                <p className="mt-4 text-sm leading-7 text-[#52615b]">
                  The evidence is strongest when the claim is traced to the
                  source passage and compared with another study{" "}
                  <span className="font-semibold text-[#1f6b4f]">[1] [2]</span>.
                </p>
              </div>
            </div>
          </div>

          <form action="#" className="border-t border-[#d8d2c7] bg-[#fdfbf7] p-4 sm:p-5">
            <label htmlFor="research-question" className="sr-only">
              Research question
            </label>
            <div className="border border-[#c9c4bb] bg-white p-3 transition focus-within:border-[#1f6b4f]">
              <textarea
                id="research-question"
                rows={3}
                placeholder="Ask a research question..."
                className="w-full resize-none bg-transparent px-1 text-sm leading-6 text-[#26322d] outline-none placeholder:text-[#a0a29d]"
              />
              <div className="mt-2 flex flex-col gap-3 border-t border-[#e1ddd5] pt-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex gap-1">
                  <button
                    type="button"
                    aria-label="Add document context"
                    className="grid size-9 place-items-center text-[#89918c] transition hover:bg-[#edf4ef] hover:text-[#1f6b4f]"
                  >
                    <Icon name="file" className="size-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Add citation source"
                    className="grid size-9 place-items-center text-[#89918c] transition hover:bg-[#f5efe1] hover:text-[#aa7c32]"
                  >
                    <Icon name="link" className="size-4" />
                  </button>
                </div>
                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 bg-[#1f6b4f] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#185740]"
                >
                  Ask research assistant
                  <Icon name="send" className="size-4" />
                </button>
              </div>
            </div>
          </form>
        </section>

        <aside className="grid min-w-0 gap-5 md:grid-cols-2 xl:grid-cols-1">
          <section className="border border-[#d8d2c7] bg-white p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-[#26322d]">Document context</p>
                <p className="mt-1 text-xs text-[#89918c]">2 demo documents</p>
              </div>
              <Icon name="file" className="size-4 text-[#1f6b4f]" />
            </div>
            <div className="mt-5 space-y-2">
              {demoDocuments.map((document) => (
                <button
                  type="button"
                  key={document.title}
                  className="w-full border border-[#ded9cf] bg-[#fdfbf7] p-3 text-left transition hover:border-[#b9cec1] hover:bg-[#f5f8f5]"
                >
                  <p className="truncate text-xs font-semibold text-[#52615b]">
                    {document.title}
                  </p>
                  <p className="mt-1 text-[10px] text-[#89918c]">
                    {document.detail}
                  </p>
                </button>
              ))}
            </div>
            <button
              type="button"
              className="mt-4 flex items-center gap-2 text-xs font-semibold text-[#1f6b4f] transition hover:text-[#aa7c32]"
            >
              <Icon name="plus" className="size-4" />
              Add document context
            </button>
          </section>

          <section className="border border-[#d8d2c7] bg-white p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-[#26322d]">Source citations</p>
                <p className="mt-1 text-xs text-[#89918c]">Demo citations</p>
              </div>
              <Icon name="link" className="size-4 text-[#aa7c32]" />
            </div>
            <div className="mt-5 space-y-5">
              {demoCitations.map((citation) => (
                <div key={citation.index} className="border-l-2 border-[#d4c49f] pl-3">
                  <div className="flex gap-2">
                    <span className="text-[10px] font-semibold text-[#aa7c32]">
                      {citation.index}
                    </span>
                    <p className="text-xs font-semibold text-[#52615b]">
                      {citation.source}
                    </p>
                  </div>
                  <p className="mt-2 text-[11px] leading-5 text-[#89918c]">
                    “{citation.excerpt}”
                  </p>
                </div>
              ))}
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
