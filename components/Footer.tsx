export default function Footer() {
  return (
    <footer className="bg-[var(--ink)] text-[var(--canvas)]">
      <div className="mx-auto grid max-w-[1320px] grid-cols-12 gap-x-8 gap-y-10 px-6 py-16">
        <div className="col-span-12 md:col-span-5">
          <p
            className="font-[var(--font-display)] font-extrabold leading-[0.9] tracking-[-0.035em]"
            style={{ fontSize: "clamp(1.9rem, 3.4vw, 2.6rem)" }}
          >
            Jabbour <span className="italic font-[var(--font-prose)] font-light text-[var(--rust)]">&amp;</span> Co.
          </p>
          <p className="mt-3 max-w-[36ch] font-[var(--font-prose)] italic text-[16px] leading-[1.55] text-[var(--canvas)]/75">
            Stockton’s most trusted multi-trade crew. Owner-led by Charlie Jabbour. <br />
            110 recommendations on Nextdoor and counting.
          </p>
        </div>

        <div className="col-span-6 md:col-span-2">
          <p className="font-[var(--font-display)] text-[12px] font-bold uppercase tracking-[0.2em] text-[var(--rust)]">
            Trades
          </p>
          <ul className="mt-3 space-y-2 font-[var(--font-prose)] text-[15px] leading-[1.55] text-[var(--canvas)]/85">
            <li>Full Remodels</li>
            <li>Dry Rot</li>
            <li>Roof + Siding</li>
            <li>Fence + Walkway</li>
            <li>Bathrooms</li>
          </ul>
        </div>

        <div className="col-span-6 md:col-span-2">
          <p className="font-[var(--font-display)] text-[12px] font-bold uppercase tracking-[0.2em] text-[var(--rust)]">
            Sections
          </p>
          <ul className="mt-3 space-y-2 font-[var(--font-prose)] text-[15px] leading-[1.55] text-[var(--canvas)]/85">
            <li><a className="hover:text-[var(--rust)]" href="#trades">Trades</a></li>
            <li><a className="hover:text-[var(--rust)]" href="#story">The Crew</a></li>
            <li><a className="hover:text-[var(--rust)]" href="#process">Process</a></li>
            <li><a className="hover:text-[var(--rust)]" href="#reviews">Reviews</a></li>
            <li><a className="hover:text-[var(--rust)]" href="#faq">FAQ</a></li>
          </ul>
        </div>

        <div className="col-span-12 md:col-span-3">
          <p className="font-[var(--font-display)] text-[12px] font-bold uppercase tracking-[0.2em] text-[var(--rust)]">
            Reach Charlie
          </p>
          <a
            href="tel:+12092713371"
            className="mt-3 block font-[var(--font-display)] text-[26px] font-bold tracking-[-0.02em] hover:text-[var(--rust)]"
          >
            (209) 271-3371
          </a>
          <p className="mt-2 font-[var(--font-prose)] italic text-[14px] leading-[1.55] text-[var(--canvas)]/65">
            Stockton, CA and surrounding neighborhoods. Same-day callback.
          </p>
        </div>
      </div>
      <div className="border-t border-[var(--canvas)]/15">
        <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-3 px-6 py-5 font-[var(--font-prose)] italic text-[13px] text-[var(--canvas)]/60">
          <span>© {new Date().getFullYear()} Jabbour Handyman Services</span>
          <span>Stockton, California</span>
          <span>Owner-led since the first neighbor’s fence.</span>
        </div>
      </div>
    </footer>
  );
}
