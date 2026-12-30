# SKILLENT V1 — Starter Project

A responsive React + TypeScript + Vite starter for SKILLENT, using the brand palette:
- Deep Indigo `#262954`
- Soft Ice Blue `#ABDBF1`

Taglines: **Building People, Not Just Students.** / **Beyond Learning. Into Life.**

## What is included
- Home dashboard and age-group-aware skill recommendations
- Skill Library with starter activities
- Local progress tracking and XP
- Learner profile and age-group selection
- English / Malayalam interface labels (starter-level bilingual UI)
- LocalStorage persistence
- Basic PWA manifest and service worker
- Responsive desktop and mobile layout

## Requirements
Node.js 18.18+ (or a current supported LTS) and npm.

## Run locally
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## GitHub Pages
1. Create a GitHub repository named `skillent-app`.
2. Set the repository remote and push this project to the repository root.
3. The Vite base path is configured for the repository name `skillent-app` when `GITHUB_ACTIONS` is set. If your repository name differs, update `base` in `vite.config.ts`.
4. Configure GitHub Pages to deploy the `gh-pages` branch, or add a GitHub Actions workflow appropriate to your repository.

Optional manual deployment:
```bash
npm install
npm run build
npx gh-pages -d dist
```

## Privacy and limitations
- Profile, language choice, completed activities and XP are stored only in the current browser's LocalStorage.
- No login, backend, cloud sync, analytics, or remote database is included.
- This is a starter MVP, not a complete learning platform. The activity catalogue is sample content; quizzes, scenario engines, parent/guardian controls, safeguarding workflows, richer Malayalam translations, multiple learner profiles, and comprehensive accessibility/testing remain to be implemented.
- The PWA service worker is a minimal starter cache. Test offline behaviour on the target hosting environment before production use.
- No official logo or founder photograph has been embedded because verified original brand assets were not available.

## Suggested next steps
1. Replace sample activities with reviewed age-specific learning content.
2. Add parent/guardian consent and child-safeguarding flows before onboarding children.
3. Expand Malayalam translations and test with native speakers.
4. Add scenario-based practice, quizzes, badges, streaks and milestone logic.
5. Add automated tests and accessibility checks.
6. Confirm the official logo and founder image before adding brand assets.

## Contact
Mohammed Shaheer K — Founder & CEO  
mohammedshaheer.business@gmail.com  
WhatsApp: +91 97787 18770
