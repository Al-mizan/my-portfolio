# Md. Al-mizan — Portfolio

Personal engineering portfolio for **Md. Al-mizan** (CSE 51, Jahangirnagar University, Dhaka, Bangladesh), built as a static **Vite + React + TypeScript + Tailwind CSS v4** site and deployed to GitHub Pages via GitHub Actions.

**Live site:** https://al-mizan.github.io/my-portfolio/  
**Resume PDF:** https://al-mizan.github.io/my-portfolio/Al-mizan_resume.pdf

## Highlights

- **Editorial Technical design:** Warm paper light theme and ink-slate dark theme with a persistent manual toggle (respects OS preference by default with FOUC prevention). `Newsreader` display serif, `Inter` body, and `JetBrains Mono` metrics.
- **Experience & Projects:** Paid client build **RodeRide** (in development) featured under Experience, plus 7 filterable projects with custom theme-aware SVG architecture diagrams and native `<dialog>` case-study modals.
- **Verified records:** IEEE CS BDC Symposium 2026 Paper #180 metrics, SpotSync `go test -race` results, MU / KU / DUET hackathons, CP stats, and 5 linked certificates.
- **Zero-backend contact:** One-click Copy Email button plus a `:user-invalid`-validated `mailto:` draft launcher.

## Local Development

```bash
npm install
npm run dev
```

Build the static bundle (`dist/`):

```bash
npm run build
npm run preview
```

## GitHub Pages Deployment

`.github/workflows/deploy.yml` builds `dist/` on pushes to `main` and publishes it via `actions/deploy-pages@v4`. In repository **Settings → Pages**, set **Source** to **GitHub Actions** once when switching from legacy branch serving.

## Updating the Resume PDF

Replace `public/Al-mizan_resume.pdf` and push to `main`; Vite copies it directly to `dist/Al-mizan_resume.pdf`.

## License

MIT License — see [LICENSE](LICENSE).
