# Cars — Luxury Car Rental Website

A web development practice project created by following an online course.
The original course design is retained; this revision improves mobile layout
and basic form behaviour.

**Live demo:** https://rhktrlwmd.github.io/cars/

## Technology

Angular 20, TypeScript, HTML, CSS, Angular Reactive Forms, HTTP API, GitHub Pages.

## Features

- Car catalogue with brand filters.
- Catalogue loading and a local fallback dataset from the course.
- Responsive layout for desktop, tablet and mobile screens.
- Demonstration booking form with validation. It does not submit personal
  data or create real bookings.

The catalogue depends on the external course endpoint
`https://testologia.ru/cars-data`. If the endpoint is unavailable, the original course sample data are used instead. Some car photos are still hosted by the course provider and may be unavailable.

## Source code

The original Angular project and readable source files are in [source/](source/). The root contains the production build used by GitHub Pages.

## Local development

With a compatible Node.js version and npm installed:

```bash
cd source
npm ci
npm start
```

Open the URL shown by Angular CLI (normally localhost:4200).

## Production build

```bash
npm run build
```

The generated static site is in `dist/demo/browser/`. The production base URL
is `/cars/`, matching the existing GitHub Pages project.
