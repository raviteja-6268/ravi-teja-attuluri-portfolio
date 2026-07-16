const LINKS = [
  { href: "#about", label: "about" },
  { href: "#experience", label: "experience" },
  { href: "#work", label: "work" },
  { href: "#skills", label: "skills" },
  { href: "#contact", label: "contact" },
];

export default function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-base-border/80 bg-base-bg/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a
          href="#top"
          className="flex items-center gap-2 font-mono text-sm font-semibold text-ink-primary"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded border border-signal-pass/40 bg-signal-pass/10 text-signal-pass">
            &gt;_
          </span>
          rt<span className="text-signal-pass">.</span>attuluri
        </a>
        <nav className="hidden gap-8 font-mono text-xs uppercase tracking-widest text-ink-muted md:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-signal-pass"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href="mailto:ravitejaattuluri@gmail.com"
          className="rounded border border-signal-pass/40 px-3 py-1.5 font-mono text-xs text-signal-pass transition-colors hover:bg-signal-pass/10"
        >
          say hi
        </a>
      </div>
    </header>
  );
}
