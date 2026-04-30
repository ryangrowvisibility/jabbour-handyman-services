export default function Hero() {
  return (
    <section id="top" className="relative">
      <div className="mx-auto max-w-[1320px] px-6 pt-14 pb-24 md:pt-20">
        {/* Editorial dateline */}
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[var(--ink)] pb-3 font-[var(--font-prose)] italic text-[14px] text-[var(--quiet)]">
          <span>Stockton, California</span>
          <span className="not-italic font-[var(--font-display)] tracking-[-0.01em] text-[var(--ink)]">
            Vol. XII <span className="text-[var(--rust)]">·</span> A Family-Run Multi-Trade Crew
          </span>
          <span>Est. by Charlie Jabbour</span>
        </div>

        <div className="mt-12 grid grid-cols-12 gap-x-8 gap-y-10">
          {/* Headline column */}
          <div className="col-span-12 lg:col-span-8">
            <p className="font-[var(--font-prose)] italic text-[18px] leading-[1.5] text-[var(--rust)]">
              The neighbor you call when —
            </p>
            <h1
              className="mt-3 font-[var(--font-display)] font-extrabold leading-[0.9] tracking-[-0.04em]"
              style={{ fontSize: "clamp(3rem, 8.4vw, 8.4rem)" }}
            >
              the siding’s
              <br />
              <span className="italic font-[var(--font-prose)] font-light text-[var(--rust)]">rotted</span>,
              <br /> the roof leaks
              <br /> &amp; the fence
              <br />
              <span className="italic font-[var(--font-prose)] font-light">won’t stand.</span>
            </h1>

            <p
              className="mt-10 max-w-[42ch] font-[var(--font-prose)] text-[20px] leading-[1.55] text-[var(--ink-2)]"
            >
              Charlie Jabbour and a small Stockton crew take on the work most contractors split
              into three trips and three invoices — full remodels through dry rot, siding, roof,
              fence, bath, plumbing, walkway, and the tree branch leaning on the porch. One
              honest crew, one honest number, explained before any tool comes off the truck.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-5">
              <a
                href="tel:+12092713371"
                className="btn-press inline-flex items-center gap-3 rounded-full bg-[var(--ink)] px-7 py-4 font-[var(--font-display)] text-[16px] font-bold tracking-[-0.01em] text-[var(--canvas)] hover:bg-[var(--rust)]"
              >
                Call Charlie · (209) 271-3371
                <span aria-hidden>→</span>
              </a>
              <a
                href="#process"
                className="font-[var(--font-prose)] italic text-[18px] text-[var(--ink-2)] underline decoration-[var(--rust)] decoration-2 underline-offset-[6px] hover:text-[var(--rust)]"
              >
                See how a job gets quoted
              </a>
            </div>
          </div>

          {/* Asymmetric trust column */}
          <aside className="col-span-12 lg:col-span-4 lg:pt-3">
            <div className="rounded-[18px] border border-[var(--ink)]/30 bg-[var(--canvas-deep)] p-7">
              <p className="font-[var(--font-prose)] italic text-[15px] leading-[1.5] text-[var(--quiet)]">
                Listed on Visit Stockton’s neighbor directory. <br /> Recommended on Nextdoor.
                Quoted by phone, signed at the curb.
              </p>

              <div className="mt-7 grid grid-cols-2 gap-x-5 gap-y-7">
                <div>
                  <p
                    className="font-[var(--font-display)] font-extrabold leading-[0.9] tracking-[-0.04em] pulse-soft"
                    style={{ fontSize: "clamp(3.4rem, 7vw, 5.4rem)" }}
                  >
                    110
                  </p>
                  <p className="mt-1 font-[var(--font-prose)] italic text-[14px] leading-[1.35] text-[var(--ink-2)]">
                    Nextdoor neighbor recommendations &mdash; an unusual number for a Stockton
                    handyman.
                  </p>
                </div>
                <div>
                  <p
                    className="font-[var(--font-display)] font-extrabold leading-[0.9] tracking-[-0.04em]"
                    style={{ fontSize: "clamp(3.4rem, 7vw, 5.4rem)" }}
                  >
                    11
                  </p>
                  <p className="mt-1 font-[var(--font-prose)] italic text-[14px] leading-[1.35] text-[var(--ink-2)]">
                    Distinct trades on a single ticket — remodel down to tree trim.
                  </p>
                </div>
                <div>
                  <p
                    className="font-[var(--font-display)] font-bold leading-[0.95] tracking-[-0.025em]"
                    style={{ fontSize: "clamp(1.7rem, 2.8vw, 2.2rem)" }}
                  >
                    Owner-led
                  </p>
                  <p className="mt-1 font-[var(--font-prose)] italic text-[14px] leading-[1.35] text-[var(--ink-2)]">
                    Charlie writes the quote and works the job, both.
                  </p>
                </div>
                <div>
                  <p
                    className="font-[var(--font-display)] font-bold leading-[0.95] tracking-[-0.025em]"
                    style={{ fontSize: "clamp(1.7rem, 2.8vw, 2.2rem)" }}
                  >
                    Stockton
                  </p>
                  <p className="mt-1 font-[var(--font-prose)] italic text-[14px] leading-[1.35] text-[var(--ink-2)]">
                    Service-area locked to the neighborhoods we know cold.
                  </p>
                </div>
              </div>
            </div>

            <p className="mt-6 font-[var(--font-prose)] italic text-[14px] leading-[1.55] text-[var(--quiet)]">
              <span className="not-italic font-[var(--font-display)] font-bold text-[var(--ink)]">
                A note on the proof —
              </span>{" "}
              We don’t pad a star rating with strangers. The folks recommending Charlie are
              the ones living three streets over.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
