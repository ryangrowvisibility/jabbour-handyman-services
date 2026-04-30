const REVIEWS = [
  {
    body:
      "Charlie clearly explained why the siding was failing and how the crew planned to repair it before they started any work. The repair held through the rainy season — no callbacks.",
    person: "Stockton homeowner",
    context: "Rotted-siding repair",
  },
  {
    body:
      "We had Jabbour out for roof repair and a stucco close-up around two windows. Great job at a fair price — and the close-up looks like the rest of the wall, not a patch.",
    person: "Stockton homeowner",
    context: "Roof + stucco close-up",
  },
  {
    body:
      "Very honest, professional, knowledgeable and kind. Totally trust these guys.",
    person: "Repeat customer",
    context: "Multi-job customer",
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="border-b border-[var(--ink)] bg-[var(--canvas-deep)]">
      <div className="mx-auto max-w-[1320px] px-6 py-24">
        <div className="grid grid-cols-12 gap-x-8 border-b border-[var(--ink)] pb-6">
          <p className="col-span-12 md:col-span-3 font-[var(--font-prose)] italic text-[14px] uppercase tracking-[0.18em] text-[var(--rust)]">
            §&nbsp;04 · Reviews
          </p>
          <h2
            className="col-span-12 md:col-span-9 font-[var(--font-display)] font-extrabold leading-[0.9] tracking-[-0.04em]"
            style={{ fontSize: "clamp(2.4rem, 5.6vw, 5rem)" }}
          >
            What the <br />
            <span className="italic font-[var(--font-prose)] font-light text-[var(--rust)]">
              neighbors say
            </span>
            .
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-x-10 gap-y-14">
          {REVIEWS.map((r) => (
            <article key={r.context}>
              <p className="font-[var(--font-display)] text-[42px] font-extrabold leading-[0.7] text-[var(--rust)]">
                “
              </p>
              <p className="mt-2 font-[var(--font-prose)] text-[20px] leading-[1.5] text-[var(--ink)]">
                {r.body}
              </p>
              <div className="mt-6 border-t border-[var(--ink)]/40 pt-4 font-[var(--font-display)] text-[14px] font-bold uppercase tracking-[0.2em] text-[var(--ink-2)]">
                {r.person}
                <span className="text-[var(--rust)]"> · </span>
                <span className="font-normal normal-case font-[var(--font-prose)] italic text-[15px] tracking-normal text-[var(--quiet)]">
                  {r.context}
                </span>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap items-center gap-3 border-t border-[var(--ink)]/40 pt-7">
          <span className="font-[var(--font-display)] text-[16px] font-bold uppercase tracking-[0.2em] text-[var(--rust)]">
            ★ 110
          </span>
          <span className="font-[var(--font-prose)] italic text-[18px] leading-[1.5] text-[var(--ink-2)]">
            recommendations on Nextdoor &mdash; this is what people typed in to their actual
            neighbors, on the platform their actual neighbors read.
          </span>
        </div>
      </div>
    </section>
  );
}
