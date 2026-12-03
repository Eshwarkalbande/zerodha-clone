# Landing site

The landing site is a Create React App project for the educational brokerage-interface clone. It uses React Router for the local pages and a separately hosted dashboard and API.

## Run locally

1. Start MongoDB and the backend from `../backend`.
2. Copy `.env.example` to `.env` and adjust the URLs if your local ports differ.
3. Install dependencies and start the development server:

```text
npm install
npm start
```

The landing site defaults to `http://localhost:3000`; the API defaults to `http://localhost:3002`, and the dashboard defaults to `http://localhost:3001`.

## Routes

`/`, `/signup`, `/about`, `/product`, `/pricing`, and `/support` are implemented in-app. Unknown paths display a local not-found page. SPA rewrite configuration is provided for Vercel and static hosts that support `_redirects`.

Signup creates a demo profile only. The landing app does not collect financial information or offer account services. External resources are labeled and open in a new tab; app-to-app links use the configured dashboard URL.

## Commands

```text
npm test -- --watchAll=false
npm run build
```

Useful related files:

- `src/config.js`: API and dashboard URL configuration.
- `src/landing_page/ExternalLink.js`: accessible external-link treatment.
- `src/landing_page/useRevealOnScroll.js`: reduced-motion-aware reveal effect.
- `src/landing_page/landing_page.test.js`: route, signup, support-search, navigation, and external-link tests.
