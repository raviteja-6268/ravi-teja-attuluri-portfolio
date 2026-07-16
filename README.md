# Ravi Teja Attuluri — Portfolio

A recruiter-facing portfolio for a Mobile Automation / QA (Software Engineering) profile, built around a "CI console" design language — a nod to the Jenkins pipelines and Appium test runs the content is drawn from.

## Overview

- **Role framing:** Software Engineer — Mobile Test Automation (mid-level, 3+ years)
- **Design direction:** dark, structured, GitHub/CI-console inspired — IBM Plex Mono for headings and data, Inter for body copy, teal (`#4FD1C5`) as the single accent color
- **Signature element:** an animated "test run" terminal in the hero that loops real automation output (pass/fail chips, scenario counts) instead of a generic hero image
- **Sections:** Hero → About → Experience (commit-log timeline) → Featured Work (3 case studies: problem / action / result) → Skills matrix → Recognition → Contact

## Tech Stack

- [Next.js 14](https://nextjs.org/) (App Router)
- [Tailwind CSS](https://tailwindcss.com/) with a custom token set (colors, fonts, keyframes) in `tailwind.config.js`
- Plain JavaScript (no TypeScript, no external UI kit) — kept intentionally dependency-light
- No environment variables and no external APIs required

## Project Structure

```
.
├── app/
│   ├── globals.css      # Tailwind layers, fonts, base styles
│   ├── layout.js        # Root layout + metadata
│   └── page.js           # Assembles all sections
├── components/
│   ├── Nav.js
│   ├── Hero.js
│   ├── TerminalConsole.js  # signature animated element
│   ├── About.js
│   ├── Experience.js
│   ├── Projects.js
│   ├── Skills.js
│   ├── Achievements.js
│   └── Contact.js
├── public/
├── jsconfig.json         # "@/" import alias
├── tailwind.config.js
├── postcss.config.js
├── next.config.js
└── package.json
```

## Local Setup

Requires Node.js 18.17 or newer.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To verify a production build locally:

```bash
npm run build
npm run start
```

## Content

All copy is rewritten from the candidate's resume/LinkedIn export — metrics (60% coverage increase, 200+ automated scenarios, 150+ debugged issues, 40% reduced manual effort) are carried over as-is; framing and phrasing are original to this site.
