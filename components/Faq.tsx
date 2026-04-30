"use client";

import { useState } from "react";

const ITEMS = [
  {
    q: "What areas in and around Stockton do you serve?",
    a: "We work the City of Stockton and the close-in unincorporated neighborhoods — Lincoln Village, Brookside, Spanos Park, Weston Ranch, Lodi’s south end, and the rural lots just east of town. If you’re inside thirty minutes of Stockton, give Charlie a call and he’ll tell you straight.",
  },
  {
    q: "Are you really one crew that handles all eleven trades?",
    a: "Yes. The crew is small — two to four people depending on the job — and Charlie is on every site. We don’t sub the work to a different crew per trade. That’s the reason a remodel that touches roof, siding, dry rot, plumbing, and bath all stays on one schedule and one ticket.",
  },
  {
    q: "How does an estimate work? Is it free?",
    a: "An estimate is free. We come to the address, look at the actual problem, ask the questions a contractor asks, and write you a price by hand. We don’t use the kind of estimating software that pads the number with line items the homeowner can’t read.",
  },
  {
    q: "Will the price change once you start the job?",
    a: "Only if tear-down reveals something the estimate couldn’t see — rot behind a wall, a joist that’s split, a flashing detail somebody buried under stucco. When that happens, the work stops. We document it, show you (or the adjuster) what we found, and you sign off on the supplement before any added work goes on the bill.",
  },
  {
    q: "Do you handle insurance claims?",
    a: "Sometimes — for storm damage, leak damage, or a fence taken out by a tree. Charlie writes the supplement honest and we deal with the carrier directly. We don’t inflate the estimate to leave room for the deductible.",
  },
  {
    q: "What hours can I call?",
    a: "Stockton hours, neighbor hours. If Charlie is up a ladder, leave a voicemail with the address and what failed; he calls back the same day, usually within a couple of hours. No after-hours emergency line — if a tree is on the roof, call the city first and us second.",
  },
  {
    q: "How do I find recommendations from other Stockton neighbors?",
    a: "We’re listed on Visit Stockton’s neighbor directory and recommended on Nextdoor — the 110 recommendations there are public. The fastest way to vet us is to type ‘Jabbour Handyman’ into Nextdoor and read what your actual neighborhood says.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="border-b border-[var(--ink)] bg-[var(--canvas)]">
      <div className="mx-auto max-w-[1320px] px-6 py-24">
        <div className="grid grid-cols-12 gap-x-8 border-b border-[var(--ink)] pb-6">
          <p className="col-span-12 md:col-span-3 font-[var(--font-prose)] italic text-[14px] uppercase tracking-[0.18em] text-[var(--rust)]">
            §&nbsp;05 · FAQ
          </p>
          <h2
            className="col-span-12 md:col-span-9 font-[var(--font-display)] font-extrabold leading-[0.9] tracking-[-0.04em]"
            style={{ fontSize: "clamp(2.4rem, 5.6vw, 5rem)" }}
          >
            Things people <br />
            <span className="italic font-[var(--font-prose)] font-light text-[var(--rust)]">
              ask first.
            </span>
          </h2>
        </div>

        <ul className="mt-6 divide-y divide-[var(--ink)]/30">
          {ITEMS.map((it, i) => {
            const isOpen = open === i;
            return (
              <li key={it.q}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="grid w-full grid-cols-12 items-baseline gap-x-6 py-7 text-left lift-prose"
                  aria-expanded={isOpen}
                >
                  <span className="col-span-1 font-[var(--font-display)] text-[16px] font-bold tracking-[-0.01em] text-[var(--rust)]">
                    Q{String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className="col-span-9 font-[var(--font-display)] font-bold leading-[1.05] tracking-[-0.025em]"
                    style={{ fontSize: "clamp(1.3rem, 2.2vw, 1.75rem)" }}
                  >
                    {it.q}
                  </span>
                  <span
                    className="col-span-2 justify-self-end font-[var(--font-display)] text-[20px] font-bold tracking-[-0.02em] text-[var(--ink-2)]"
                    aria-hidden
                  >
                    {isOpen ? "—" : "+"}
                  </span>
                </button>
                {isOpen && (
                  <div className="grid grid-cols-12 gap-x-6 pb-8 pl-1">
                    <p className="col-span-12 md:col-start-2 md:col-span-9 font-[var(--font-prose)] text-[19px] leading-[1.6] text-[var(--ink-2)]">
                      {it.a}
                    </p>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
