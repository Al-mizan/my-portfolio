# Md. Al-mizan — Portfolio

Personal portfolio website for **Md. Al-mizan** (CSE 51, Jahangirnagar University, Dhaka, Bangladesh), deployed on GitHub Pages.

**Live site:** https://al-mizan.github.io/my-portfolio/  
**Resume PDF:** https://al-mizan.github.io/my-portfolio/Al-mizan_resume.pdf

## Overview

A single-page static portfolio presenting selected 2026 research and engineering work, technical stack, hackathons, competitive programming milestones, verified certifications, and a working email-draft contact form with no external backend.

### Sections

- **Hero & Identity:** Education timeline (`Jan 2023 – Jan 2027`, CGPA `3.65+`), focus areas, and direct resume PDF link.
- **Selected Projects:** Cross-Lingual Skill Poisoning Benchmark (IEEE Paper #180), Medix, RodeRide, Prostuti (`Prostuti` + `backend_prostuti`), Smart_Department, Multi-Language Data Mining Execution Interface, QueueStorm Investigator, and SpotSync.
- **Skills & Tech Stack:** Grouped overview across languages, frameworks/mobile, data/infrastructure, and AI/evaluation.
- **Achievements, Hackathons & Certifications:** Paper #180 at IEEE CS BDC Symposium 2026, MU / KU / DUET hackathons, ICPC 2024 & CP stats, and 5 linked certificates.
- **Contact:** Accessible form that validates inputs and opens a pre-filled `mailto:` draft to `mdalmizanakon@gmail.com`, with a clickable fallback link.

## Tech Stack

- Semantic HTML5
- CSS3 (custom properties, Grid + Subgrid, light/dark `prefers-color-scheme`, Forced Colors support)
- Minimal vanilla JavaScript (mobile navigation toggle + `mailto:` contact form handler)
- GitHub Pages (served from `main`)

## Local Preview

No build step or package manager is required. Serve the repo root with any static HTTP server:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000/`.

## Resume PDF

`Al-mizan_resume.pdf` lives at the repository root and is served directly by GitHub Pages at:

`https://al-mizan.github.io/my-portfolio/Al-mizan_resume.pdf`

To update the live resume, replace `Al-mizan_resume.pdf` at the repo root and push to `main`.

## License

This repository is licensed under the [MIT License](LICENSE).
