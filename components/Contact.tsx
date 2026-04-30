export default function Contact() {
  return (
    <section id="contact" className="border-b border-[var(--ink)] bg-[var(--canvas)]">
      <div className="mx-auto max-w-[1320px] px-6 py-24">
        <div className="grid grid-cols-12 gap-x-8 border-b border-[var(--ink)] pb-6">
          <p className="col-span-12 md:col-span-3 font-[var(--font-prose)] italic text-[14px] uppercase tracking-[0.18em] text-[var(--rust)]">
            §&nbsp;06 · Contact
          </p>
          <h2
            className="col-span-12 md:col-span-9 font-[var(--font-display)] font-extrabold leading-[0.9] tracking-[-0.04em]"
            style={{ fontSize: "clamp(2.4rem, 5.6vw, 5rem)" }}
          >
            Pick up <br />
            <span className="italic font-[var(--font-prose)] font-light text-[var(--rust)]">
              the phone
            </span>
            .
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-12 gap-x-10 gap-y-12">
          <div className="col-span-12 lg:col-span-7">
            <p className="font-[var(--font-prose)] italic text-[16px] leading-[1.55] text-[var(--quiet)]">
              Charlie answers most calls himself. If he doesn’t pick up, leave the address and
              what failed; he calls back the same day.
            </p>
            <a
              href="tel:+12092713371"
              className="lift-prose mt-3 block font-[var(--font-display)] font-extrabold leading-[0.85] tracking-[-0.045em] text-[var(--ink)]"
              style={{ fontSize: "clamp(3.6rem, 11vw, 9rem)" }}
            >
              (209)<br />271-3371
            </a>
            <div className="mt-7 flex flex-wrap gap-4">
              <a
                href="tel:+12092713371"
                className="btn-press inline-flex items-center gap-3 rounded-full bg-[var(--ink)] px-7 py-4 font-[var(--font-display)] text-[16px] font-bold tracking-[-0.01em] text-[var(--canvas)] hover:bg-[var(--rust)]"
              >
                Call the shop · (209) 271-3371 <span aria-hidden>→</span>
              </a>
              <a
                href="https://nextdoor.com/pages/jabbour-handyman-services-stockton-ca/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press inline-flex items-center gap-3 rounded-full border border-[var(--ink)] bg-transparent px-7 py-4 font-[var(--font-display)] text-[16px] font-bold tracking-[-0.01em] text-[var(--ink)] hover:bg-[var(--canvas-deep)]"
              >
                Read 110 Nextdoor recommendations <span aria-hidden>↗</span>
              </a>
            </div>
          </div>

          <aside className="col-span-12 lg:col-span-5 grid grid-cols-1 gap-y-8 border-l border-[var(--ink)]/40 lg:pl-10">
            <div>
              <p className="font-[var(--font-display)] text-[14px] font-bold uppercase tracking-[0.2em] text-[var(--rust)]">
                Phone
              </p>
              <p className="mt-2 font-[var(--font-display)] text-[22px] font-bold tracking-[-0.02em]">
                (209) 271-3371
              </p>
              <p className="mt-1 font-[var(--font-prose)] italic text-[15px] text-[var(--quiet)]">
                Charlie typically returns calls within a few hours.
              </p>
            </div>
            <div>
              <p className="font-[var(--font-display)] text-[14px] font-bold uppercase tracking-[0.2em] text-[var(--rust)]">
                Service Area
              </p>
              <p className="mt-2 font-[var(--font-prose)] text-[18px] leading-[1.5] text-[var(--ink-2)]">
                Stockton, CA and the surrounding neighborhoods — Lincoln Village, Brookside,
                Spanos Park, Weston Ranch, and points within thirty minutes of town.
              </p>
            </div>
            <div>
              <p className="font-[var(--font-display)] text-[14px] font-bold uppercase tracking-[0.2em] text-[var(--rust)]">
                Owner
              </p>
              <p className="mt-2 font-[var(--font-prose)] text-[18px] leading-[1.5] text-[var(--ink-2)]">
                Charlie Jabbour. He writes the estimate, runs the crew, and answers the phone
                — usually before you finish leaving the message.
              </p>
            </div>
            <div>
              <p className="font-[var(--font-display)] text-[14px] font-bold uppercase tracking-[0.2em] text-[var(--rust)]">
                Where else to find us
              </p>
              <ul className="mt-2 space-y-1 font-[var(--font-prose)] text-[17px] leading-[1.55] text-[var(--ink-2)]">
                <li>
                  <a
                    className="lift-prose"
                    href="https://nextdoor.com/pages/jabbour-handyman-services-stockton-ca/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Nextdoor — Jabbour Handyman Services ↗
                  </a>
                </li>
                <li>
                  <a
                    className="lift-prose"
                    href="https://www.facebook.com/p/Jabbour-Handyman-Services-100057644461468/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Facebook ↗
                  </a>
                </li>
                <li>
                  <a
                    className="lift-prose"
                    href="https://www.visitstockton.org/directory/jabbour-handyman-services/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Visit Stockton directory ↗
                  </a>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
