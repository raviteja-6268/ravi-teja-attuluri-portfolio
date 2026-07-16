const SKILL_GROUPS = [
  {
    label: "Languages",
    items: ["Python", "SQL"],
  },
  {
    label: "Automation & Testing",
    items: ["Appium (Android/iOS)", "UiAutomator2", "XCUITest", "PyTest", "Selenium"],
  },
  {
    label: "API & Data",
    items: ["REST API", "Postman", "Python Requests"],
  },
  {
    label: "CI/CD & Tooling",
    items: ["Jenkins", "Git", "GitHub", "Docker", "ADB"],
  },
  {
    label: "AI & GenAI",
    items: ["Prompt Engineering", "ChatGPT", "GitHub Copilot", "Google Gemini", "Claude AI"],
  },
  {
    label: "Process",
    items: ["Agile", "SDLC / STLC", "Test Strategy", "Defect Triage (JIRA, Buganizer)"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="border-b border-base-border px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <p className="section-label">04 / skills</p>
        <h2 className="mt-4 max-w-xl text-2xl font-semibold text-ink-primary sm:text-3xl">
          The stack behind every test run
        </h2>

        <div className="mt-10 grid gap-px overflow-hidden rounded-lg border border-base-border bg-base-border sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group) => (
            <div key={group.label} className="bg-base-surface p-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-signal-pass">
                {group.label}
              </p>
              <ul className="mt-4 space-y-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-sm text-ink-muted"
                  >
                    <span className="h-1 w-1 shrink-0 rounded-full bg-ink-faint" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
