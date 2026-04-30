export default function Header() {
  return (
    <header className="relative z-10 border-b border-[var(--ink)] bg-[var(--canvas)]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1320px] items-center justify-between px-6 py-4">
        <a href="#top" className="font-[var(--font-display)] text-[20px] font-extrabold leading-[1] tracking-[-0.025em]">
          Jabbour <span className="text-[var(--rust)] italic font-[var(--font-prose)] font-medium">&amp;</span> Co.
        </a>
        <nav className="hidden md:flex items-center gap-9 font-[var(--font-prose)] italic text-[16px] text-[var(--ink-2)]">
          <a className="lift-prose" href="#trades">Trades</a>
          <a className="lift-prose" href="#story">The Crew</a>
          <a className="lift-prose" href="#process">How We Work</a>
          <a className="lift-prose" href="#reviews">Reviews</a>
          <a className="lift-prose" href="#faq">FAQ</a>
        </nav>
        <a
          href="tel:+12092713371"
          className="font-[var(--font-display)] text-[15px] font-bold tracking-[-0.01em] text-[var(--ink)] hover:text-[var(--rust)]"
        >
          (209) 271-3371
        </a>
      </div>
    </header>
  );
}
