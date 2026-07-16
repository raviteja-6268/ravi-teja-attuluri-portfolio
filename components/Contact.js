export default function Contact() {
  return (
    <section id="contact" className="bg-dot-grid px-6 py-24">
      <div className="mx-auto max-w-3xl text-center">
        <p className="section-label justify-center flex">06 / contact</p>
        <h2 className="mt-4 text-balance text-3xl font-semibold text-ink-primary sm:text-4xl">
          Have a Pixel build that needs
          <span className="text-signal-pass"> a safety net?</span>
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-ink-muted">
          Immediate joiner, based in Hyderabad, open to relocation. I reply
          fastest by email.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <a
            href="mailto:ravitejaattuluri@gmail.com"
            className="rounded-md bg-signal-pass px-6 py-3 font-mono text-sm font-semibold text-base-bg transition-transform hover:-translate-y-0.5"
          >
            ravitejaattuluri@gmail.com
          </a>
          <a
            href="tel:+919248781701"
            className="rounded-md border border-base-border px-6 py-3 font-mono text-sm text-ink-primary transition-colors hover:border-signal-pass/50 hover:text-signal-pass"
          >
            +91 92487 81701
          </a>
          <a
            href="https://linkedin.com/in/ravitejaattuluri"
            target="_blank"
            rel="noreferrer"
            className="rounded-md border border-base-border px-6 py-3 font-mono text-sm text-ink-primary transition-colors hover:border-signal-pass/50 hover:text-signal-pass"
          >
            linkedin.com/in/ravitejaattuluri
          </a>
        </div>

        <p className="mt-16 font-mono text-[11px] text-ink-faint">
          © {new Date().getFullYear()} Ravi Teja Attuluri. Built with Next.js
          &amp; Tailwind CSS.
        </p>
      </div>
    </section>
  );
}
