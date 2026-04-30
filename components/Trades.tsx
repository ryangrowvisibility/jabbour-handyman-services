const TRADES = [
  {
    title: "Full Home Remodels",
    note: "From the slab up — kitchens, baths, additions, layout reworks. Single crew, one schedule, one ticket.",
  },
  {
    title: "Dry Rot Repair",
    note: "We find the rot behind the siding, replace what’s gone, and stop the source. Charlie shows you what failed before he writes the supplement.",
  },
  {
    title: "Siding Replacement",
    note: "Lap, panel, board-and-batten — pulled, repaired, re-flashed, re-painted. We don’t just hide damage behind new boards.",
  },
  {
    title: "Roof Repairs",
    note: "Leaks, flashing, valley work, shingle replacement around skylights and stucco close-ups. Patched-right, not patched-pretty.",
  },
  {
    title: "Fence Repair & Installation",
    note: "Wood, vinyl, post-rot rebuilds, gate hardware, hillside corrections. New fences set on dry, square posts so they outlive the warranty.",
  },
  {
    title: "Bathroom Remodeling",
    note: "Full gut, tile, plumbing, ventilation, vanity, fixture swap — a single crew so the demo and the trim go up the same week.",
  },
  {
    title: "Walkway Installation",
    note: "Concrete walks, stepping paths, paver runs, drainage falls planned right so the rain doesn’t sheet to the door.",
  },
  {
    title: "Window-Closure Stucco",
    note: "When a window or door is being closed off, we frame, sheath, foam, lath, and stucco it back to a finish that disappears into the wall.",
  },
  {
    title: "Porch Board Replacement",
    note: "Rotted decking and porch boards swapped out, joists checked, finish re-stained or painted to match.",
  },
  {
    title: "Plumbing",
    note: "The plumbing inside the trade work — fixture replacement, line repairs in the wall, supply and drain corrections that come up mid-remodel.",
  },
  {
    title: "Tree Trimming",
    note: "Limbs over the roof, dead-wooding, clearance for siding and roof work. Cleaned up before we leave the curb.",
  },
];

export default function Trades() {
  return (
    <section id="trades" className="border-b border-[var(--ink)] bg-[var(--canvas)]">
      <div className="mx-auto max-w-[1320px] px-6 py-24">
        <div className="grid grid-cols-12 gap-x-8 border-b border-[var(--ink)] pb-6">
          <p className="col-span-12 md:col-span-3 font-[var(--font-prose)] italic text-[14px] uppercase tracking-[0.18em] text-[var(--rust)]">
            §&nbsp;01 · Trades
          </p>
          <h2
            className="col-span-12 md:col-span-9 font-[var(--font-display)] font-extrabold leading-[0.9] tracking-[-0.04em]"
            style={{ fontSize: "clamp(2.4rem, 5.6vw, 5rem)" }}
          >
            Eleven trades, <br /> handled by{" "}
            <span className="italic font-[var(--font-prose)] font-light text-[var(--rust)]">
              one crew
            </span>
            .
          </h2>
        </div>

        <ol className="mt-2 divide-y divide-[var(--ink)]/30">
          {TRADES.map((t, i) => (
            <li key={t.title} className="grid grid-cols-12 items-baseline gap-x-8 gap-y-3 py-7 lift-prose">
              <span className="col-span-2 md:col-span-1 font-[var(--font-display)] text-[15px] font-bold tracking-[-0.01em] text-[var(--rust)]">
                {String(i + 1).padStart(2, "0")} /
              </span>
              <h3
                className="col-span-10 md:col-span-5 font-[var(--font-display)] font-bold leading-[1] tracking-[-0.025em]"
                style={{ fontSize: "clamp(1.55rem, 2.6vw, 2.2rem)" }}
              >
                {t.title}
              </h3>
              <p className="col-span-12 md:col-span-6 max-w-[60ch] font-[var(--font-prose)] text-[18px] leading-[1.55] text-[var(--ink-2)]">
                {t.note}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-12 flex flex-col items-start gap-3">
          <p className="font-[var(--font-prose)] italic text-[16px] leading-[1.5] text-[var(--quiet)]">
            Don’t see it on the list?
          </p>
          <a
            href="tel:+12092713371"
            className="font-[var(--font-display)] text-[20px] font-bold tracking-[-0.02em] text-[var(--ink)] underline decoration-[var(--rust)] decoration-2 underline-offset-[6px] hover:text-[var(--rust)]"
          >
            Call Charlie at (209) 271-3371 — he’ll tell you straight if it’s our work.
          </a>
        </div>
      </div>
    </section>
  );
}
