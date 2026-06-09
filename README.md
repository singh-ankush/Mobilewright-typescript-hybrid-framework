# Mobilewright Demo — Hybrid POM Framework

This repository is a minimal demo scaffold showing a hybrid Page Object Model (POM) structure using Mobilewright.

Quick start

1. Install dependencies:

```bash
npm install
```

2. Run tests:

```bash
npx mobilewright test
```

3. View HTML report:

```bash
npx mobilewright show-report
```

Files added

- `mobilewright.config.ts` — demo device/app configuration
- `pages/` — POM classes (`BasePage`, `LoginPage`, `HomePage`)
- `tests/` — example test using the POM classes

Notes

- Adjust selectors in `pages/` to match your application's UI.
- Update `mobilewright.config.ts` with your app bundle path or install settings.
