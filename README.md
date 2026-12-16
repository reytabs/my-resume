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
The contact form posts to `/api/contact`, which sends the message through SMTP (Mailgun) using the env vars listed in `.env.example` (`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `CONTACT_TO_EMAIL`).

## Deployment

The site is deployed to Vercel at https://krt-resume.vercel.app through the GitHub Actions workflow in `.github/workflows/vercel-deploy.yml`.

- Push to `main`: builds and deploys to production.
- Pull request targeting `main`: builds a preview deployment and writes the preview URL to the workflow run summary.
- Manual run (`workflow_dispatch`) on `main`: deploys to production.

The workflow uses the Vercel CLI (`vercel pull`, `vercel build`, `vercel deploy --prebuilt`) and needs three repository secrets (Settings > Secrets and variables > Actions):

| Secret | Purpose |
| --- | --- |
| `VERCEL_TOKEN` | A Vercel access token with access to the project |
| `VERCEL_ORG_ID` | The Vercel team/account ID of the `krt-resume` project |
| `VERCEL_PROJECT_ID` | The `krt-resume` project ID |

Until these secrets are added, workflow runs will fail at the Vercel steps.

The contact form reads its SMTP settings (see `.env.example`) from the Vercel project's environment variables, not from this repository.
