const STATS = [
  { n: "110", label: "Nextdoor neighbor recommendations", note: "Unusual depth for the Stockton handyman segment." },
  { n: "11", label: "Trades on one ticket", note: "Remodel · roof · siding · dry rot · fence · bath · plumbing · tree." },
  { n: "1", label: "Owner-on-the-job", note: "Charlie quotes, Charlie works, Charlie answers the phone." },
  { n: "0", label: "Surprises after work begins", note: "Tear-down findings shown before any added work goes on the bill." },
];

export default function StatBand() {
  return (
    <section className="border-b border-[var(--ink)]">
      <div className="mx-auto max-w-[1320px] px-6 py-20">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3 border-b border-[var(--ink)] pb-5">
          <h2
            className="font-[var(--font-display)] font-extrabold leading-[0.9] tracking-[-0.035em]"
            style={{ fontSize: "clamp(1.9rem, 3.6vw, 3rem)" }}
          >
            Four numbers that <span className="italic font-[var(--font-prose)] font-light text-[var(--rust)]">tell the story.</span>
          </h2>
          <p className="font-[var(--font-prose)] italic text-[14px] text-[var(--quiet)]">
            Read the proof before you read the price.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-12 gap-x-8">
          {STATS.map((s, i) => (
            <article key={s.label} className="relative">
              <p className="font-[var(--font-display)] font-bold uppercase tracking-[0.2em] text-[12px] text-[var(--rust)]">
                {String(i + 1).padStart(2, "0")} ·
              </p>
              <p
                className="mt-3 font-[var(--font-display)] font-extrabold leading-[0.85] tracking-[-0.045em]"
                style={{ fontSize: "clamp(4.5rem, 9vw, 8rem)" }}
              >
                {s.n}
              </p>
              <p className="mt-3 font-[var(--font-display)] text-[16px] font-bold tracking-[-0.01em] text-[var(--ink)]">
                {s.label}
              </p>
              <p className="mt-2 max-w-[28ch] font-[var(--font-prose)] italic text-[15px] leading-[1.5] text-[var(--ink-2)]">
                {s.note}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
