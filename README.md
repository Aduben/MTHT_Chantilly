# Holy Trinity Ethiopian Orthodox Tewahedo Church website

Next.js + TypeScript. Run: `npm install`, `npm run dev`. Build: `npm run build`. The static export is generated in `out`.

## Azure deployment (Static Web Apps)
1. Create an Azure Static Web App and add its deployment token to GitHub as `AZURE_STATIC_WEB_APPS_API_TOKEN`.
2. Push to `main`; `.github/workflows/azure-static-web-apps.yml` builds and deploys `out`.
3. The production domain is configured in `public/robots.txt`, `public/sitemap.xml`, and `app/layout.tsx`.

## Connecting real services later
- `app/services/api.ts`: set `NEXT_PUBLIC_API_BASE_URL` (for example an Azure Functions app) and forms post to `/forms/<kind>`. Without it, forms run in demo mode and send nothing.
- `app/services/logger.ts`: add Application Insights where marked TODO.
- Admin and member areas are previews only. No authentication exists yet; add Microsoft Entra External ID or Static Web Apps auth before collecting private data.
- Not yet database-driven: events, announcements, ministries and sermons are still written in `app/page.tsx`.
