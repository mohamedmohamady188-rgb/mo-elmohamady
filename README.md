# Mohamed Elmohamady — Personal Portfolio

A bilingual (English/Arabic), responsive personal portfolio built with Next.js, TypeScript, and CSS. Includes a dark/light theme toggle, RTL support, experience, projects, education, teaching philosophy, and social links.

## Run locally

1. Install Node.js 20.9 or newer.
2. Open this folder in VS Code.
3. Run:

```bash
npm install
npm run dev
```

4. Visit http://localhost:3000

## Build

```bash
npm run build
```

The project is configured for static export (`out/`) and can be deployed to Vercel or Cloudflare Pages without a paid server. For Vercel, import the GitHub repository and use the default Next.js settings. For a static host, deploy the generated `out` folder.

## Before publishing

- Replace the hero portrait placeholder with an approved professional photo.
- Verify role descriptions, dates, academic program wording, and project descriptions.
- Add a public contact email if desired (none is invented here).
- Confirm the final Vercel project slug; update `metadataBase` in `app/layout.tsx` if it differs.
- Add project links or demos only after confirming the URLs are public and correct.

## Current public links

- LinkedIn: https://www.linkedin.com/in/mohamedmohamady3/
- GitHub: https://github.com/mohamedmohamady188-rgb
