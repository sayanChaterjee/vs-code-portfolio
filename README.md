# devch — VS Code–themed portfolio

Personal portfolio of **Sayan Chatterjee**, built as a working editor: open files from the
explorer, tabs or command palette, switch colour themes, and watch the status bar follow
your cursor.

**Live:** https://vs-code-portfolio-rho.vercel.app

## Features

- **Editor shell:** titlebar with a command-center search, activity bar, collapsible explorer
  (a drawer on mobile), closable tabs, breadcrumbs, a line-number gutter, a clickable minimap,
  and a status bar with live `Ln, Col` and local time.
- **Command palette:** <kbd>⌘/Ctrl K</kbd> or <kbd>⌘/Ctrl P</kbd> to go to a file. Type `>` or
  press <kbd>⌘/Ctrl Shift P</kbd> for commands such as copying the email or opening GitHub.
  <kbd>⌘/Ctrl B</kbd> toggles the explorer.
- **Themes:** Midnight, GitHub Dark and Light. They preview live in the palette, persist in
  `localStorage`, and apply before first paint, so there's no flash.
- **Motion:** an interactive canvas dot field, a typed code card with 3D tilt, letter-split
  headings, a scroll-linked text highlight, spotlight cards, animated skill filtering and page
  transitions. All of it respects `prefers-reduced-motion`.
- **Project previews:** each project plays a muted demo clip when scrolled into view, and
  opens a lightbox with the full video and screenshots.
- **Case studies:** `docs/case-studies/*.md` open as tabs on `/projects/<slug>`, with an
  animated architecture diagram you can hover to trace, ADR-style decision cards, before/after
  result bars, failure tests and a diff-styled "what broke" log.
- **Resume:** `resume.pdf` embeds the Google Drive preview, with download and open-in-Drive
  links.
- **Production basics:** strict TypeScript, ESLint (React Compiler rules), Prettier, CI,
  security headers, Open Graph image, sitemap, robots and web manifest.

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Motion · react-icons

## Getting started

```bash
nvm use            # Node 22 (see .nvmrc; >= 20.9 required)
npm ci
cp .env.example .env.local   # optional
npm run dev        # http://localhost:3000
```

| Script           | What it does                     |
| ---------------- | -------------------------------- |
| `npm run dev`    | Development server               |
| `npm run build`  | Production build                 |
| `npm start`      | Serve the production build       |
| `npm run check`  | Typecheck, lint and format check |
| `npm run format` | Format everything with Prettier  |

### Environment variables

| Name                   | Purpose                                           |
| ---------------------- | ------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for metadata, sitemap and OG images |

## Editing content

All copy lives in [`src/content`](src/content). Components never hard-code it.

- [`profile.ts`](src/content/profile.ts): name, role, socials, achievements, focus areas.
- [`skills.ts`](src/content/skills.ts): skills and categories (logos in `public/skills`).
  Set `mono: true` for black logos so they invert on dark themes.
- [`projects.ts`](src/content/projects.ts): the projects, their highlights and media.
  Demo clips and screenshots live in `public/projects/<slug>/` (a `demo.mp4`, an optional
  `demo.webm`, and a `poster.jpg`).
- [`caseStudies.ts`](src/content/caseStudies.ts): one case study per project slug. Diagram
  nodes sit on a column/row grid; edges marked `async` are drawn dashed.
- Resume: set `resume.driveUrl` in `profile.ts` to a Google Drive share link. Share the file
  as "Anyone with the link can view", or the preview won't load.
- [`files.ts`](src/content/files.ts): the "files" in the editor. Explorer, tabs, palette,
  breadcrumbs, status bar and sitemap are all generated from it. Files with a `subfolder`
  appear in a nested explorer folder and only open a tab once visited.

## Project structure

```
src/
  app/                 routes, layout, metadata routes (sitemap, robots, OG image)
  components/
    shell/             editor chrome: titlebar, activity bar, explorer, tabs, palette…
    views/             page content (Hero, About, Skills, Projects, CaseStudy, Contact, Resume)
    case-study/        architecture diagram and case-study sections
    ui/                reusable animation primitives
  content/             all site copy and data
  lib/                 theme helpers, highlighter, hooks
```
