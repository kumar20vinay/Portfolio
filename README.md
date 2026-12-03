# Vinay Kumar — Portfolio

Personal portfolio built with [Astro](https://astro.build), TypeScript and Tailwind CSS.
Hosted on Vercel.

## Develop

```sh
cp .env.example .env   # then fill in your contact details and EmailJS keys
npm install
npm run dev      # http://localhost:4321/
npm run build    # type-check + production build into dist/
npm run preview  # serve the production build
```

## Updating content

All text, links, projects, experience and achievements live in
[`src/data/profile.ts`](src/data/profile.ts). Project images go in `src/assets/projects/`
and are resized and converted to WebP automatically at build time.

## Deploy

Vercel builds and deploys every push to `main` (framework preset: Astro).
Contact details and EmailJS keys are not in the repo: set `CONTACT_EMAIL`,
`CONTACT_PHONE`, `EMAILJS_PUBLIC_KEY`, `EMAILJS_SERVICE_ID` and `EMAILJS_TEMPLATE_ID`
under Project → Settings → Environment Variables. The build fails if any is missing.
