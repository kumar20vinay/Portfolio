// Keeps the old multi-page URLs (about.html, work.html, ...) working
// by redirecting them to the matching section of the new single page.
import type { APIRoute, GetStaticPaths } from "astro";

const legacy = { about: "about", work: "projects", resume: "resume", contact: "contact" } as const;

export const getStaticPaths = (() =>
  Object.entries(legacy).map(([page, section]) => ({ params: { page }, props: { section } }))) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props }) => {
  const target = `${import.meta.env.BASE_URL.replace(/\/$/, "")}/#${props.section}`;
  return new Response(
    `<!doctype html><meta charset="utf-8"><title>Redirecting…</title><meta http-equiv="refresh" content="0;url=${target}"><link rel="canonical" href="${target}"><a href="${target}">Continue to the page</a>`,
    { headers: { "Content-Type": "text/html; charset=utf-8" } },
  );
};
