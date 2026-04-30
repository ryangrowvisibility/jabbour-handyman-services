const STEPS = [
  {
    head: "Phone call, plain English",
    body:
      "Tell Charlie what failed and roughly when. He’ll ask two or three questions a contractor would ask — and not one a sales script would. Most calls end with a time to come look at it that same week.",
  },
  {
    head: "Walk-through at the curb",
    body:
      "Charlie comes to the address, looks at the work in person, and points to the actual problem. Photographs go on a phone. Notes go on a clipboard. Nothing is sketched in software meant to upsell you.",
  },
  {
    head: "One number, written down",
    body:
      "We give you the price the crew expects to charge — labor, materials, dump fees, all of it — and we tell you what would change the number if tear-down reveals more.",
  },
  {
    head: "Crew on site, owner on site",
    body:
      "Charlie is on the job for the parts that matter — the demo, the framing, the close-up. The same person who saw your house at the estimate is the person watching the work get done.",
  },
  {
    head: "Tear-down before the bill grows",
    body:
      "If the wall opens up and there’s rot behind it, work stops. We show you what we found before any added line goes on the invoice. You sign off on the supplement; we keep going.",
  },
  {
    head: "Walk-around at finish",
    body:
      "Before the truck pulls off the curb we walk the work with you. Anything that isn’t right — a paint flake, a board that didn’t take the stain, a fastener that sat proud — we fix today, not next week.",
  },
];

export default function Process() {
  return (
    <section id="process" className="border-b border-[var(--ink)] bg-[var(--canvas)]">
      <div className="mx-auto max-w-[1320px] px-6 py-24">
        <div className="grid grid-cols-12 gap-x-8 border-b border-[var(--ink)] pb-6">
          <p className="col-span-12 md:col-span-3 font-[var(--font-prose)] italic text-[14px] uppercase tracking-[0.18em] text-[var(--rust)]">
            §&nbsp;03 · How We Work
          </p>
          <h2
            className="col-span-12 md:col-span-9 font-[var(--font-display)] font-extrabold leading-[0.9] tracking-[-0.04em]"
            style={{ fontSize: "clamp(2.4rem, 5.6vw, 5rem)" }}
          >
            Six steps, no <br /><span className="italic font-[var(--font-prose)] font-light text-[var(--rust)]">surprises</span>.
          </h2>
        </div>

        <ol className="mt-14 grid grid-cols-1 gap-y-14 md:grid-cols-2 md:gap-x-12">
          {STEPS.map((s, i) => (
            <li key={s.head} className="grid grid-cols-12 gap-x-5">
              <div className="col-span-3 md:col-span-2">
                <p
                  className="font-[var(--font-display)] font-extrabold leading-[0.85] tracking-[-0.04em] text-[var(--rust)]"
                  style={{ fontSize: "clamp(2.6rem, 5vw, 4rem)" }}
                >
                  {String(i + 1).padStart(2, "0")}
                </p>
              </div>
              <div className="col-span-9 md:col-span-10">
                <h3
                  className="font-[var(--font-display)] font-bold leading-[1] tracking-[-0.025em]"
                  style={{ fontSize: "clamp(1.4rem, 2.4vw, 1.9rem)" }}
                >
                  {s.head}
                </h3>
                <p className="mt-3 max-w-[58ch] font-[var(--font-prose)] text-[18px] leading-[1.55] text-[var(--ink-2)]">
                  {s.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
