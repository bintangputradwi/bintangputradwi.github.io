# GitHub Pages verification, 23 December 2026

Scope: deployment configuration, documentation, and the CV asset URL. Antislop was applied during the work, as requested. This change generates no new UI, copy for the website, visual assets, or design direction. Existing direction remains documented in `anti-slop/design-rationale.md` (ENERGY 2 / RHYTHM 2 / MOTION 1).

## Delivery Gate for this change

- **Hard Gate PASS (changed behavior):** desktop header, hero, and mobile CV links download the original PDF under both `/` and `/portfolio/`. Downloaded bytes match `public/documents/bintang-putra-cv.pdf`. Both builds load with no failed requests or browser console errors. No new claims, identities, navigation entries, or visual assets were introduced.
- **Purpose-Gate: not applicable to this change.** No visual techniques were added or changed. The deployment base path follows Pages metadata so the same project supports account sites and project sites.
- **Liveliness: not applicable to this change.** Layout, typography, colors, and motion were not edited. Existing design decisions and dials remain in the design rationale.
- **Craftsmanship PASS (deployment behavior):** lint, root build, subfolder build, asset URL checks, and browser checks passed. Navigation, filters, dialogs, keyboard dismissal, theme persistence, and mobile menus remain functional in both builds.

This is a verification of the hosting change, not a new certification of every existing visual or content decision. External email and LinkedIn destinations were inspected rather than sending mail or interacting with those services.

## Evidence

- `npm.cmd run lint`: exit 0.
- `npm.cmd run build`: exit 0; root assets and CV use `/`.
- `npm.cmd run build -- --base /portfolio/ --outDir .qa/pages-subpath-dist`: exit 0; assets and CV use `/portfolio/`.
- Workflow YAML parsed successfully. Pushes to `main` and manual runs are configured. Pages write and OIDC permissions are present. Only `dist/` is uploaded.
- Linux native dependency entries for Rolldown, Tailwind, and Lightning CSS exist in `package-lock.json` for the Ubuntu runner.
- `.qa/check-github-pages.mjs`: exit 0 using headless Microsoft Edge against both generated static builds. The exact per-control records are saved in `.qa/github-pages-results.json`.

Browser click-through, repeated for `/` and `/portfolio/`:

- Header and hero Download CV: original PDF downloads.
- Mobile Download CV: original PDF downloads.
- Main and footer navigation, each Home/About/Skills/Projects/Education/Contact: matching section reached.
- View Projects, A little more about me, Selected work, Back to top, header and footer wordmarks: matching section reached.
- Skip to content: keyboard activation reaches main content.
- All, Web Application, and Full Stack filters: four projects shown.
- Frontend filter: empty state shown; Show all projects restores all four.
- Each of the four project detail buttons: correct dialog opens; Escape closes it and restores focus.
- Dialog close button and backdrop: close the dialog.
- Theme toggle: both directions work; saved preference survives reload.
- Mobile menu open and close buttons: work; each of the six navigation items reaches its section and closes the menu; Escape closes it.
- Light and dark themes at 1440px, 768px, 390px, and 320px: no horizontal overflow.
- Console/runtime errors and failed asset requests: zero.

## Publishing status

Prepared locally for the owner-supplied account `bintangputradwi`, targeting `bintangputradwi/bintangputradwi.github.io`. The public GitHub repository API returned HTTP 404, so the target is not publicly accessible; it may be absent or private. Neither the Linux nor Windows Git client found usable Git repository metadata in this folder. GitHub CLI is unavailable, and no authenticated GitHub connector is installed in this session. No repository was created or pushed, and no Pages settings or existing Vercel deployment were changed.

`DEPLOY_GITHUB_PAGES.md` and `README.md` now use the exact supplied account and repository URL. **Documentation verification PASS:** the deployment guide contains the correct remote URL and website address with no remaining `USERNAME` placeholders. Runtime code and the already verified builds were not changed during this follow-up. Publishing requires creating or connecting the target repository and enabling GitHub Actions as the Pages source, as documented in `DEPLOY_GITHUB_PAGES.md`.
