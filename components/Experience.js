const COMMITS = [
  {
    hash: "f4a9c1e",
    title: "Built the Python + Appium regression framework from the ground up",
    detail:
      "Structured it around Page Object Model so locators and flows stay reusable across Pixel phones, foldables, and tablets — automation coverage climbed 60% in the first year.",
  },
  {
    hash: "b71d203",
    title: "Wired automation into Jenkins for continuous sanity checks",
    detail:
      "Every commit now triggers a Git-tracked sanity pass, cutting the feedback loop between a code change and a known-good build from days to hours.",
  },
  {
    hash: "9e2f871",
    title: "Adopted generative AI across the test-writing workflow",
    detail:
      "Used ChatGPT and GitHub Copilot to draft edge-case scenarios, API payloads, and negative test data, then hardened AI output with real device runs before merging.",
  },
  {
    hash: "c05a44f",
    title: "Took ownership of device-level failure triage",
    detail:
      "Diagnosed 150+ failures via ADB logs and Android system traces, pairing with dev teams on root cause instead of just filing tickets.",
  },
  {
    hash: "1a83be0",
    title: "Scaled quality practice beyond my own queue",
    detail:
      "Ran a two-week onsite knowledge-transfer program in Bangalore for incoming QA engineers and kept mentoring new hires on the framework after returning.",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="border-b border-base-border px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <p className="section-label">02 / experience</p>
          <p className="font-mono text-xs text-ink-faint">
            Wipro Technologies · Client: Google · Mar 2023 — Present
          </p>
        </div>

        <h2 className="mt-4 text-2xl font-semibold text-ink-primary sm:text-3xl">
          Mobile Automation Test Engineer
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-muted">
          Embedded with Google&apos;s Pixel program, owning automation strategy
          for smartphones, foldables, and tablets across active Android and
          iOS builds.
        </p>

        <div className="relative mt-12 border-l border-base-border pl-8">
          {COMMITS.map((commit) => (
            <div key={commit.hash} className="relative pb-10 last:pb-0">
              <span className="absolute -left-[calc(2rem+5px)] top-1 h-2.5 w-2.5 rounded-full border-2 border-base-bg bg-signal-pass" />
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded border border-base-border bg-base-surface px-2 py-0.5 font-mono text-[11px] text-signal-pass">
                  {commit.hash}
                </span>
                <h3 className="text-base font-semibold text-ink-primary">
                  {commit.title}
                </h3>
              </div>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-muted">
                {commit.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
