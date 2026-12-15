# Resume Portfolio

Personal portfolio for Kevin Rey Tabada, built with Next.js (App Router), TypeScript and Tailwind CSS.

## Run

    nvm use 20   # Node >= 20.9
    npm install
    npm run dev      # http://localhost:3000
    npm run lint
    npm run build && npm start

## Edit content

All resume content lives in `src/data/resume.ts`. Sections are components in `src/components/`.
Set `NEXT_PUBLIC_SITE_URL` to the deployed URL so Open Graph links resolve correctly.
The contact form is mailto-based (no backend).
