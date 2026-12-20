// tailwind.config.js
// Every colour, face and type size resolves to a token in assets/css/tokens.css.
// The stock Tailwind palette is replaced on purpose: use these names only.
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./components/**/*.{js,vue,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./app.vue",
    "./nuxt.config.{js,ts}",
    "./error.vue",
  ],
  // base.css (assets/css) carries the reset and element rules; Tailwind's own
  // preflight and .container would override them.
  corePlugins: {
    preflight: false,
    container: false,
  },
  theme: {
    colors: {
      transparent: "transparent",
      current: "currentColor",
      paper: { DEFAULT: "var(--color-paper)", 2: "var(--color-paper-2)", 3: "var(--color-paper-3)" },
      ink: { DEFAULT: "var(--color-ink)", 2: "var(--color-ink-2)" },
      muted: "var(--color-muted)",
      rule: { DEFAULT: "var(--color-rule)", strong: "var(--color-rule-strong)" },
      teal: {
        DEFAULT: "var(--color-teal)",
        deep: "var(--color-teal-deep)",
        soft: "var(--color-teal-soft)",
        "soft-ink": "var(--color-teal-soft-ink)",
      },
      accent: { DEFAULT: "var(--color-accent)", hover: "var(--color-accent-hover)", ink: "var(--color-accent-ink)" },
      focus: "var(--color-focus)",
      "on-ink": { DEFAULT: "var(--color-on-ink)", muted: "var(--color-on-ink-muted)", rule: "var(--color-on-ink-rule)" },
      error: "var(--color-error)",
      success: "var(--color-success)",
    },
    fontFamily: {
      display: "var(--font-display)",
      body: "var(--font-body)",
    },
    extend: {
      fontSize: {
        display: ["var(--text-display)", { lineHeight: "1.02" }],
        "display-s": ["var(--text-display-s)", { lineHeight: "1.05" }],
        section: ["var(--text-section)", { lineHeight: "1.05" }],
        title: ["var(--text-title)", { lineHeight: "1.2" }],
        lead: ["var(--text-lead)", { lineHeight: "1.45" }],
      },
      borderRadius: {
        card: "var(--radius-card)",
        input: "var(--radius-input)",
      },
      boxShadow: {
        card: "var(--shadow-card)",
      },
      transitionTimingFunction: {
        out: "var(--ease-out)",
      },
      maxWidth: {
        prose: "65ch",
        container: "var(--container)",
      },
      zIndex: {
        sticky: "var(--z-sticky)",
        nav: "var(--z-sticky-nav)",
        dropdown: "var(--z-dropdown)",
        modal: "var(--z-modal)",
        toast: "var(--z-toast)",
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
