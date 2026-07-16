const ACHIEVEMENTS = [
  {
    title: "Winner's Circle Inspiring Performance Award",
    org: "Wipro Technologies",
  },
  {
    title: "Habit Flagbearer — Being Responsive Award",
    org: "Wipro Technologies",
  },
  {
    title: "Recognized by Google stakeholders",
    org: "For sustained quality standards across Pixel software releases",
  },
];

export default function Achievements() {
  return (
    <section className="border-b border-base-border px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <p className="section-label">05 / recognition</p>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {ACHIEVEMENTS.map((item) => (
            <div
              key={item.title}
              className="rounded-lg border border-base-border bg-base-surface p-5"
            >
              <p className="font-mono text-signal-warn">★</p>
              <p className="mt-3 text-sm font-semibold leading-snug text-ink-primary">
                {item.title}
              </p>
              <p className="mt-1.5 text-xs text-ink-faint">{item.org}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-base-border pt-8 font-mono text-xs text-ink-faint">
          <span>B.Tech, Information Technology</span>
          <span>Aditya College of Engineering and Technology · 2018–2022</span>
          <span>CGPA 7.3 / 10</span>
        </div>
      </div>
    </section>
  );
}
