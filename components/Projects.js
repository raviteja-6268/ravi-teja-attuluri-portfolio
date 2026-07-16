const PROJECTS = [
  {
    id: "01",
    title: "Pixel Regression Automation Framework",
    stack: ["Python", "Appium", "PyTest", "UiAutomator2", "XCUITest"],
    problem:
      "Manual regression across smartphones, foldables, and tablets couldn't keep pace with quarterly Pixel release cycles.",
    action:
      "Designed a Page Object Model framework spanning Android and iOS, standardizing locators and flows so new device variants plug in without rewriting suites.",
    result: "Automation coverage up 60% · 200+ scenarios now run unattended",
  },
  {
    id: "02",
    title: "AI-Assisted Test Generation Pipeline",
    stack: ["ChatGPT", "GitHub Copilot", "Prompt Engineering", "Postman"],
    problem:
      "Hand-writing edge cases, API payloads, and negative scenarios was the slowest part of every new feature rollout.",
    action:
      "Built prompt-engineering workflows that draft Appium-Python scripts, request payloads, and negative test data, then validated every AI suggestion against real devices before merge.",
    result: "Cut test-authoring time enough to absorb 200+ new scenarios without adding headcount",
  },
  {
    id: "03",
    title: "Continuous Sanity Pipeline on Jenkins",
    stack: ["Jenkins", "Git", "Docker", "Buganizer"],
    problem:
      "Regressions were surfacing late, after they'd already reached broader test rings.",
    action:
      "Integrated the automation suite into Jenkins, triggering sanity runs on every commit and routing failures straight into Buganizer with full ADB context.",
    result: "Reduced manual regression effort by 40% and shortened defect feedback cycles",
  },
];

export default function Projects() {
  return (
    <section id="work" className="border-b border-base-border px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <p className="section-label">03 / featured work</p>
        <h2 className="mt-4 max-w-xl text-2xl font-semibold text-ink-primary sm:text-3xl">
          Three systems that keep Pixel releases honest
        </h2>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col rounded-lg border border-base-border bg-base-surface p-6 transition-all hover:-translate-y-1 hover:border-signal-pass/50 hover:shadow-[0_20px_40px_-24px_rgba(79,209,197,0.35)]"
            >
              <span className="font-mono text-xs text-ink-faint">{project.id}</span>
              <h3 className="mt-3 text-lg font-semibold text-ink-primary">
                {project.title}
              </h3>

              <dl className="mt-5 space-y-3 text-sm leading-relaxed text-ink-muted">
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-widest text-signal-fail/80">
                    Problem
                  </dt>
                  <dd className="mt-1">{project.problem}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-widest text-signal-info/80">
                    Action
                  </dt>
                  <dd className="mt-1">{project.action}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-widest text-signal-pass/90">
                    Result
                  </dt>
                  <dd className="mt-1 font-medium text-ink-primary">
                    {project.result}
                  </dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-base-border pt-4">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-base-border px-2 py-1 font-mono text-[10px] text-ink-faint transition-colors group-hover:border-signal-pass/30 group-hover:text-signal-pass"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
