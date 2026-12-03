// Shared component styles so buttons, cards, chips and links look the same everywhere.

const btnBase =
  "inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-[0.95rem] font-semibold transition-colors duration-200";

export const ui = {
  container: "mx-auto w-full max-w-6xl px-5 sm:px-8",
  btnPrimary: `${btnBase} bg-accent text-on-accent hover:bg-[#ffb84d]`,
  btnSecondary: `${btnBase} border border-line text-ink hover:border-muted hover:bg-surface`,
  card: "rounded-xl border border-line bg-surface",
  chip: "rounded-md bg-surface-2 px-2.5 py-1 text-[0.8rem] font-medium text-muted",
  link: "font-medium text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:decoration-accent",
  eyebrow: "text-sm font-medium text-accent",
  h3: "text-xl font-semibold",
};
