const FOCUS_AREAS = [
  {
    tag: "Framework Design",
    detail:
      "Python + Appium suites built on Page Object Model, so new device coverage takes hours, not weeks.",
  },
  {
    tag: "Cross-Platform",
    detail:
      "UiAutomator2 for Android, XCUITest for iOS, one strategy for both — fewer duplicated test paths.",
  },
  {
    tag: "AI-Assisted QA",
    detail:
      "Prompt-engineered ChatGPT and Copilot workflows to draft edge cases, payloads, and scripts faster.",
  },
  {
    tag: "Release Reliability",
    detail:
      "Jenkins-integrated regression runs and ADB-level debugging that keep quarterly Pixel releases on track.",
  },
];

export default function About() {
  return (
    <section id="about" className="border-b border-base-border px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <p className="section-label">01 / about</p>
        <div className="mt-5 grid gap-12 md:grid-cols-[1.1fr_1fr]">
          <p className="text-balance text-xl leading-relaxed text-ink-primary sm:text-2xl">
            I&apos;ve spent the last three years inside Google&apos;s Pixel QA
            pipeline, turning manual regression cycles into automated ones.
            My frameworks now cover smartphones, foldables, and tablets across
            live Android and iOS builds — and I lean on generative AI to keep
            that coverage growing without growing the team.
          </p>
          <div className="grid gap-5 sm:grid-cols-2">
            {FOCUS_AREAS.map((item) => (
              <div
                key={item.tag}
                className="rounded-lg border border-base-border bg-base-surface p-4 transition-colors hover:border-signal-pass/40"
              >
                <p className="font-mono text-xs font-semibold text-signal-pass">
                  {item.tag}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
