# Bintang Putra Dwi Pamungkas portfolio

A static, frontend-only portfolio built with React, Vite, Tailwind CSS, and Lucide React. Includes Home, About, Skills, Projects, Education, Contact, and a footer. There is no backend, database, authentication, API server, or contact form.

## Run locally

Use Node.js 22.12 or newer.

```sh
npm install
npm run dev
```

On Windows PowerShell, if execution policy blocks `npm.ps1`, use `npm.cmd` in place of `npm`. No execution-policy changes are necessary.

```sh
npm run lint
npm run build
npm run preview
```

The production build is written to `dist/`.

## Add your content

Edit `src/data/portfolio.js`. The updated owner-supplied CV, email, GitHub and LinkedIn URLs, education, employment, and training have been added. Missing project URLs remain `null` and display honest availability messages.

| Field | What to supply |
| --- | --- |
| `profile.email` | Your real email address |
| `profile.githubUrl` | Your verified GitHub profile URL |
| `profile.linkedinUrl` | Your verified LinkedIn profile URL |
| `profile.cvUrl` | A local PDF path built from `import.meta.env.BASE_URL`, after adding your actual CV to `public/documents/` |
| `projects[].technologies` | Only technologies confirmed for that particular project |
| `projects[].githubUrl` | The verified project repository URL |
| `projects[].liveDemoUrl` | The real deployed demo URL |

CV buttons download the original supplied PDF from `public/documents/bintang-putra-cv.pdf`. If `cvUrl` is removed, they fall back to an availability dialog. LinkedIn uses the supplied URL and email uses `mailto:`. Missing GitHub, repository, and demo URLs appear as text rather than broken links. External profile and project links open in a new tab.

Four projects are documented using the supplied archives: the academic information system, BSI Management System, the TOPSIS employee decision-support application, and Sistem Monitoring Kegiatan Siswa. Their server-side code, templates, and database usage support both **Web Application** and **Full Stack** classifications. The Frontend filter has an honest empty state because no standalone frontend project was supplied.

The academic system uses custom PHP MVC, JavaScript, Tailwind CSS, and MySQL. It is not labeled Laravel. The BSI application uses Laravel, Blade, Bootstrap, and MySQL. The TOPSIS application uses PHP, Bootstrap, JavaScript, MySQL, and Chart.js. The student monitoring application uses PHP, Laravel, Livewire, Tailwind CSS, and MySQL; its spreadsheet export is CSV, as confirmed by the export controller and service. These describe the showcased projects; the portfolio itself remains React/Vite with no backend.

Projects use a text-only layout at the owner's request. No diagrams, screenshots, image placeholders, or image links appear in the project section. The previously copied diagrams have also been removed from the public assets. No project ZIP, PHP source, database dump, credentials, or dependency folder is copied into the published assets.

Use the exported `projectTemplate` when adding projects. Replace its placeholder values and set `isPlaceholder: false` once the content is verified. The template is deliberately not included in the published project list. Project details support an overview and feature list. Optional `categories` allow a project to match multiple filters, and `featured` gives the main project a wide text layout.

Do not infer project technologies from the skills list. No dates, GPA, employment, awards, or certifications have been invented.

## Deploy to GitHub Pages

Follow [Panduan hosting GitHub Pages](DEPLOY_GITHUB_PAGES.md) for Indonesian instructions using PowerShell. The owner supplied the GitHub account `bintangputradwi`. Create a public repository named `bintangputradwi.github.io` to publish at `https://bintangputradwi.github.io/`.

The workflow in `.github/workflows/deploy-pages.yml` installs dependencies with `npm ci`, runs lint and the Vite build, and publishes only `dist/` after pushes to `main`. In the repository, select **Settings → Pages → Build and deployment → Source → GitHub Actions** before deployment. The workflow also supports manual runs from the Actions tab.

The build reads the base path from GitHub Pages, supporting both account sites (`/`) and project sites (`/REPOSITORY/`) without editing `vite.config.js`. The CV URL uses the same base path so downloads work in either location.

No secrets, database, or server functions are required. The workflow uses the GitHub-provided token. The single page uses section anchors and needs no SPA routing rewrite. See the [official Vite GitHub Pages guide](https://vite.dev/guide/static-deploy.html#github-pages).

The portfolio is published at [bintangputradwi.github.io](https://bintangputradwi.github.io/). Push updates to `main` in the target repository to run the deployment workflow.

The earlier [Vercel guide](DEPLOY_VERCEL.md) and configuration remain available for existing deployments. GitHub Pages does not use them.

## Metadata and accessibility

`index.html` includes the page title, description, Open Graph text, and social-card text. A canonical URL, `og:url`, and social-preview image are intentionally omitted until a real domain and approved image are available. Update these once you have them.

The interface includes semantic landmarks, a skip link, visible keyboard focus, labeled mobile navigation, native dialogs with focus restoration, a reduced-motion preference, light/dark themes, and 44px touch targets. New visitors see the owner-selected dark charcoal and lime design; saved theme preferences remain respected. The theme preference is saved locally on the visitor’s device. No analytics or remote font requests are included; the Latin DM Sans variable font is bundled locally.

## Design and verification

The supplied `.codex/skills/DESIGN.md` was empty and has been preserved. The request’s explicit design direction informed the implementation. See `anti-slop/design-rationale.md` for design choices and `anti-slop/audit-004-2026-09-16.md` for the fourth project and deployment-readiness checks. Earlier audits are historical snapshots of the initial build, content updates, and text-only layout.

Browser testing tools and screenshots live in the ignored `.qa/` directory and are not runtime dependencies or deployment assets.
