# devch — VS Code–themed portfolio

Personal portfolio of **Sayan Chatterjee**, built as a working editor: open files from the
explorer, tabs or command palette, switch colour themes, and watch the status bar follow
your cursor.

**Live:** https://vs-code-portfolio-rho.vercel.app

## Features

- **Editor shell:** titlebar with a command-center search, activity bar, collapsible explorer
  closable tabs, breadcrumbs, a line-number gutter, a clickable minimap and a status bar with live `Ln, Col` and
  local time. Phones get a bottom bar, with the full file list behind the file name.
- **Command palette:** <kbd>⌘/Ctrl K</kbd> or <kbd>⌘/Ctrl P</kbd> to search files and
  commands together. Type `>` or press <kbd>⌘/Ctrl Shift P</kbd> for commands only, such as copying the email or opening GitHub.
  <kbd>⌘/Ctrl B</kbd> toggles the explorer.
- **Themes:** Midnight, GitHub Dark and Light. They preview live in the palette, persist in
  `localStorage`, and apply before first paint, so there's no flash.
- **Measured results:** before/after numbers are drawn as diff lines with bars to scale, on
  the home page and in each case study.
- **Motion:** short entrances, bars that grow into place and a diagram that draws itself. All
  of it respects `prefers-reduced-motion`.
- **Project previews:** each project opens a viewer with its demo video and screenshots.
  Muted demos play in view on the home page and in case studies.
- **Case studies:** `docs/case-studies/*.md` open as tabs on `/projects/<slug>`, with an
  animated architecture diagram you can hover to trace, ADR-style decisions, before/after
  results, failure tests and a diff-styled "what broke" log.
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
- [`skills.ts`](src/content/skills.ts): skills grouped by category, with single-colour icons from react-icons.
- [`measured.ts`](src/content/measured.ts): the before/after numbers on the home page.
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
    ui/                shared page, diff, demo and viewer components
  content/             all site copy and data
  lib/                 theme helpers, button styles, motion settings, hooks
```
