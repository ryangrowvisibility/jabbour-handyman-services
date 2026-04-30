export default function Story() {
  return (
    <section id="story" className="border-b border-[var(--ink)] bg-[var(--canvas-deep)]">
      <div className="mx-auto max-w-[1320px] px-6 py-24">
        <div className="grid grid-cols-12 gap-x-8">
          <aside className="col-span-12 md:col-span-3 mb-8 md:mb-0 md:sticky md:top-24 md:self-start">
            <p className="font-[var(--font-prose)] italic text-[14px] uppercase tracking-[0.18em] text-[var(--rust)]">
              §&nbsp;02 · The Crew
            </p>
            <p
              className="mt-4 font-[var(--font-display)] font-extrabold leading-[0.92] tracking-[-0.035em]"
              style={{ fontSize: "clamp(2rem, 3.4vw, 2.8rem)" }}
            >
              Owner-led. <br />
              <span className="italic font-[var(--font-prose)] font-light text-[var(--rust)]">
                Stockton-bound.
              </span>
            </p>
            <p className="mt-5 font-[var(--font-prose)] italic text-[14px] leading-[1.55] text-[var(--quiet)]">
              The crew is small and stays small on purpose. Charlie is on every job long enough
              to know what’s under the wall before it gets opened.
            </p>
          </aside>

          <div className="col-span-12 md:col-span-9 md:pl-4">
            <p className="dropcap font-[var(--font-prose)] text-[20px] leading-[1.55] text-[var(--ink)]">
              Charlie Jabbour didn’t set out to run an eleven-trade outfit. He started by fixing
              one neighbor’s fence, then patching another neighbor’s porch where the boards had
              given out, then pulling the dry rot from a side wall that had been wet for the
              better part of a year. The list of trades on this page is what happens when you
              answer the phone for fifteen years and don’t turn down work because it’s outside a
              specialty.
            </p>

            <p className="mt-6 font-[var(--font-prose)] text-[19px] leading-[1.65] text-[var(--ink-2)]">
              That’s the reason a Stockton homeowner with rotted siding will tell you Charlie
              walked them through what was failing and how the crew planned to repair it{" "}
              <em>before any tool came off the truck.</em> It’s the reason another customer who
              had Jabbour fix a roof and stucco-close a window called it a great job at a fair
              price. It’s the reason a third repeat customer just shrugged and said,{" "}
              <em>“Very honest, professional, knowledgeable and kind. Totally trust these guys.”</em>
            </p>

            <p className="mt-6 font-[var(--font-prose)] text-[19px] leading-[1.65] text-[var(--ink-2)]">
              The shop doesn’t advertise on Yelp or Angi. The 110 recommendations on Nextdoor are
              from people who live three streets away — neighbors typing each other’s names into
              the local feed because something needed fixing and Charlie was the answer. Visit
              Stockton lists Jabbour Handyman in the city’s neighbor directory, which is the kind
              of credential that costs nothing to brag about and means everything when the rain
              starts coming through the roof.
            </p>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-x-7 gap-y-7 border-t border-[var(--ink)]/40 pt-8">
              <div>
                <p className="font-[var(--font-display)] font-bold text-[14px] uppercase tracking-[0.18em] text-[var(--rust)]">
                  House rule 01
                </p>
                <p className="mt-2 font-[var(--font-prose)] text-[18px] leading-[1.55] text-[var(--ink-2)]">
                  Find what’s wrong before you write the price. Tear-down first, supplement later
                  — never quietly.
                </p>
              </div>
              <div>
                <p className="font-[var(--font-display)] font-bold text-[14px] uppercase tracking-[0.18em] text-[var(--rust)]">
                  House rule 02
                </p>
                <p className="mt-2 font-[var(--font-prose)] text-[18px] leading-[1.55] text-[var(--ink-2)]">
                  Clean up like guests, not crew. The driveway and the curb get the same attention
                  the work did.
                </p>
              </div>
              <div>
                <p className="font-[var(--font-display)] font-bold text-[14px] uppercase tracking-[0.18em] text-[var(--rust)]">
                  House rule 03
                </p>
                <p className="mt-2 font-[var(--font-prose)] text-[18px] leading-[1.55] text-[var(--ink-2)]">
                  If the job needs an extra day to be right, it takes the extra day. The
                  neighborhood is going to be here next week.
                </p>
              </div>
            </div>

            <p className="mt-10 font-[var(--font-display)] font-bold text-[16px] uppercase tracking-[0.18em] text-[var(--ink)]">
              — Charlie Jabbour, Owner / Stockton, CA
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
