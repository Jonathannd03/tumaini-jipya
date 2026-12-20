# Design: Tumaini Jipya e.V.

The locked system. Every Hallmark run reads this first and pages share it. Change it on purpose; the file is the rule.

## System
- Genre: editorial
- Shape of the first page: a Split hero (headline, one sentence and the two actions on columns 1 to 6; the hero's own photograph, hands holding a seedling, framed on 7 to 12 and never wider than 30rem, because the file is 520px wide; the frame may grow only with a larger file). The project photograph belongs to the projects page and is never the hero
- Inner pages: a Banner hero (`UiPageHero`: the page name on columns 1 to 7, its one line on 8 to 12, a hairline under it), then ruled lists, splits and wells
- Theme: brand (teal and amber, Outfit and Inter), with the material of a well-run community notice: flat paper, ink rules, hairlines, one colour that means open
- Axes: light/geometric-sans/chromatic-teal · posture: full palette (ink for text; teal for links, the join action, states and focus; amber only on the give action)

## Tokens
`assets/css/tokens.css` is the source of truth; `tailwind.config.js` maps every Tailwind colour, face and type size to it (the stock palette is gone: `bg-paper`, `text-ink`, `text-ink-2`, `text-muted`, `border-rule`, `bg-teal-soft`, `text-on-ink`…).
```css
:root {
  --color-paper: oklch(98.6% 0.006 185);  --color-paper-2: oklch(96.4% 0.011 185);  --color-paper-3: oklch(93.2% 0.016 185);
  --color-ink: oklch(23% 0.032 195);  --color-ink-2: oklch(33% 0.03 195);  --color-muted: oklch(47% 0.024 195);  --color-rule: oklch(88.5% 0.014 188);
  --color-teal: oklch(47% 0.088 186);  --color-teal-soft: oklch(93.5% 0.04 182);
  --color-accent: oklch(83% 0.155 80);  --color-accent-ink: oklch(25% 0.05 60);  --color-focus: oklch(50% 0.11 186);
  --font-display: "Outfit" 600;  --font-body: "Inter" 400 and 600;
  --radius-card: 14px;  --radius-input: 10px;  --radius-pill: 999px;  --rule-hair: 1px;  --shadow-card: only on things that float (menus);
}
```
The spacing scale, the type scale (`--text-display`, `--text-display-s`, `--text-section`, `--text-title`, `--text-lead`), the easings and the durations are the scaffold's and live in `tokens.css`. `base.css` sets h1 to h3, `.lead`, `.container`, the focus ring and the slots.

## Components (assets/css/tailwind.css, `@layer components`)
- `.btn` teal fill (join, send, contact) · `.btn--give` amber fill, only for Spenden · `.btn--quiet` paper with a rule edge · `.btn--sm` in the header. 48px tall, 10px radius, Inter 600, never wraps.
- `.link` teal, 600, a pale teal underline that darkens on hover.
- `.ruled` an ink rule on top, hairlines between rows. `.well` paper-2 with a hairline edge. `.tag`, `.tag--open` (teal: active, open), `.tag--later` (outline: planned, coming soon).
- `.grid-12` the twelve columns; `.section`, `.section--s`, `.section--l` the three section gaps. `.field`, `.field-label`, `.field-help` for forms.
- Shared Vue: `UiPageHero`, `UiContentSection` (backgrounds white, tinted, dark), `UiSectionHeader` (split head block), `UiCtaBanner` (a close under a 2px ink rule).

## Rules every page keeps
- A word never breaks across two lines, in any language, at any width. No `hyphens: auto`. The large sizes (`--text-display-s`, `--text-section`) cap at 7.5vw so the longest German words fit a 320px phone. Hyphenated compounds in copy use a non-breaking hyphen (U+2011: E‑Mail, Duisburg‑Süd); "Tumaini Jipya e.V.", "§ 8", "Art. 13" and "4.600 €" use non-breaking spaces. Grids with long headings stay one or two columns until the column can hold them (mission areas three across only from lg, membership steps two by two).
- No eyebrows: no pill or small label above a heading. No uppercase or tracked labels. No icon tiles, no gradients, no cards inside cards, no hover lifts, no blur circles.
- Headings one weight and one colour: never a highlighted word.
- Teal means open, active or join (a tag, a link, the join button, focus); never a teal field or teal running text.
- Never an invented figure, quote or logo. Goals are goals: never past tense, never a progress bar.
- Copy from the locale files; any change goes into de, en and fr together. No en or em dashes, no middle-dot joined strings, no arrows glued to links.

## Motion
- Character: still. Only state moves (underlines, menus, button press). No reveal, no counter. Under reduced motion everything ends at once.

## Exports
`assets/css/tokens.css` and the Tailwind mapping in `tailwind.config.js`.
