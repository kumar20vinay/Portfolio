// @ts-check
import { defineConfig, envField } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// Deployed on Vercel. Vercel sets VERCEL_PROJECT_PRODUCTION_URL during its builds,
// which gives canonical and Open Graph links the right domain.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export default defineConfig({
  site: host ? `https://${host}` : "http://localhost:4321",
  vite: { plugins: [tailwindcss()] },
  // Contact details and form keys come from .env locally and from Vercel's
  // environment variables in production, so they are never committed to the repo.
  // The build fails if any is missing, so the site never ships without them.
  env: {
    schema: {
      CONTACT_EMAIL: envField.string({ context: "server", access: "public" }),
      CONTACT_PHONE: envField.string({ context: "server", access: "public" }),
      EMAILJS_PUBLIC_KEY: envField.string({ context: "server", access: "public" }),
      EMAILJS_SERVICE_ID: envField.string({ context: "server", access: "public" }),
      EMAILJS_TEMPLATE_ID: envField.string({ context: "server", access: "public" }),
    },
  },
});
