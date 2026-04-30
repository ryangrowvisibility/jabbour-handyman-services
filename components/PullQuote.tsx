export default function PullQuote() {
  return (
    <section className="border-y border-[var(--ink)] bg-[var(--canvas-deep)]">
      <div className="mx-auto max-w-[1320px] px-6 py-20 md:py-28">
        <figure className="grid grid-cols-12 gap-x-8 gap-y-6">
          <p className="col-span-12 md:col-span-2 font-[var(--font-prose)] italic text-[14px] leading-[1.5] text-[var(--quiet)]">
            From a repeat <br /> Jabbour customer
          </p>
          <blockquote className="col-span-12 md:col-span-10">
            <p
              className="font-[var(--font-prose)] italic leading-[1.05] tracking-[-0.015em] text-[var(--ink)]"
              style={{ fontSize: "clamp(2.2rem, 5.5vw, 5.4rem)" }}
            >
              <span className="text-[var(--rust)] not-italic font-[var(--font-display)] font-extrabold">“</span>
              Very honest, professional, knowledgeable and kind.{" "}
              <span className="text-[var(--ink-2)]">Totally trust these guys.</span>
              <span className="text-[var(--rust)] not-italic font-[var(--font-display)] font-extrabold">”</span>
            </p>
            <figcaption className="mt-7 flex items-center gap-3 font-[var(--font-display)] text-[14px] font-bold uppercase tracking-[0.18em] text-[var(--ink-2)]">
              <span className="inline-block h-px w-9 bg-[var(--rust)]" aria-hidden />
              Repeat customer · Stockton, CA
            </figcaption>
          </blockquote>
        </figure>
      </div>
    </section>
  );
}
