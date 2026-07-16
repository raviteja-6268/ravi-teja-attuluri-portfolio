import TerminalConsole from "./TerminalConsole";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative border-b border-base-border bg-dot-grid px-6 pb-20 pt-16 md:pt-24"
    >
      <div className="mx-auto grid max-w-6xl gap-14 md:grid-cols-2 md:items-center">
        <div className="animate-fadeUp">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-base-border bg-base-surface px-3 py-1 font-mono text-[11px] text-ink-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-signal-pass" />
            Hyderabad, India · open to relocate
          </div>

          <h1 className="text-balance font-mono text-4xl font-semibold leading-tight text-ink-primary sm:text-5xl">
            I make sure Pixel
            <br />
            devices ship <span className="text-signal-pass">without breaking.</span>
          </h1>

          <p className="mt-6 max-w-lg text-balance text-base leading-relaxed text-ink-muted">
            Mobile automation engineer on Google&apos;s Pixel program at Wipro.
            I design Python + Appium frameworks that catch regressions across
            phones, foldables, and tablets before they reach a release build —
            and I use AI tooling to write, debug, and scale that coverage faster.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#work"
              className="rounded-md bg-signal-pass px-5 py-3 font-mono text-sm font-semibold text-base-bg transition-transform hover:-translate-y-0.5 hover:shadow-[0_8px_24px_-8px_rgba(79,209,197,0.6)]"
            >
              View the frameworks →
            </a>
            <a
              href="mailto:ravitejaattuluri@gmail.com"
              className="rounded-md border border-base-border px-5 py-3 font-mono text-sm text-ink-primary transition-colors hover:border-signal-pass/50 hover:text-signal-pass"
            >
              ravitejaattuluri@gmail.com
            </a>
          </div>

          <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-base-border pt-6">
            {[
              ["3+", "years on Pixel QA"],
              ["60%", "coverage gained"],
              ["150+", "device bugs closed"],
            ].map(([value, label]) => (
              <div key={label}>
                <dt className="font-mono text-2xl font-semibold text-ink-primary">
                  {value}
                </dt>
                <dd className="mt-1 text-xs leading-snug text-ink-faint">{label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="animate-fadeUp [animation-delay:150ms] [animation-fill-mode:backwards]">
          <TerminalConsole />
        </div>
      </div>
    </section>
  );
}
