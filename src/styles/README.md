# DynaOps365 styles

Tailwind v4 (CSS-first) configuration generated from the Figma design system
([DynaOps365 Website → Design System](https://www.figma.com/design/PMrpOG7kirRGVTrhdQ55ju/DynaOps365-Website?node-id=8021-2)).

| File             | Purpose                                                                                                                                                                                                    |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `tokens.css`     | Figma variables as CSS custom properties: primitives, semantic colours (Figma Light mode), EN/AR type metrics. Names match Figma 1:1, so Dev Mode code such as `var(--text-primary, #14171a)` works as-is. |
| `theme.css`      | `@theme` block mapping tokens to Tailwind utilities and the `container-page` utility.                                                                                                                      |
| `base.css`       | Element defaults (font, canvas background, focus ring, selection).                                                                                                                                         |
| `typography.css` | Type-role utilities (`text-h1`, `text-body-md`, …).                                                                                                                                                        |
| `components.css` | Import list for the shared recipes in `components/`: `button.css`, `input.css`, `badge.css`, `card.css` and `reveal.css`, one file per recipe.                                                             |

## Global or component stylesheet

The global layer holds the design system only: tokens, theme, base, type roles and recipes used across areas.
CSS for a single section lives next to that component in its own stylesheet (`styleUrl`), for example the feature-card illustration slot in `shared/ui/feature-card/feature-card.css`.
Component stylesheets use plain `var(--token)` values, which need no import, and Angular scopes them and ships them with the page that uses them.
Promote a pattern to a global recipe or `@utility` only once a second area of the site needs it.
Component styles sit outside Tailwind's layers, so they win over utilities on the same element: keep their properties distinct from the template's utilities.

## Modes

- **Colour**: light only. The Figma file also defines a Dark mode for the same semantic
  tokens; it is intentionally not shipped. Because every utility goes through the semantic
  layer, adding it later means one extra block of variable overrides in `tokens.css`.
- **Arabic**: `<html lang="ar" dir="rtl">`. Family switches to IBM Plex Sans Arabic and every
  role picks up its Arabic line-height; tracking resets to 0. `lang="ar"` on a subtree works
  for mixed-language pages. Use Tailwind's `rtl:` / `ltr:` variants and logical properties
  (`ps-4`, `ms-auto`, `text-start`) for layout.

## Token → utility map

| Figma                                                              | CSS variable                          | Tailwind                                                                                                                                        |
| ------------------------------------------------------------------ | ------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `bg/canvas`, `bg/surface`, `bg/subtle`, `bg/inverse`               | `--bg-canvas` …                       | `bg-canvas`, `bg-surface`, `bg-subtle`, `bg-inverse`                                                                                            |
| `bg/brand`, `bg/brand-subtle`                                      | `--bg-brand`, `--bg-brand-subtle`     | `bg-brand`, `bg-brand-subtle`                                                                                                                   |
| `text/primary`, `text/secondary`, `text/tertiary`                  | `--text-primary` …                    | `text-fg`, `text-fg-secondary`, `text-fg-tertiary`                                                                                              |
| `text/inverse`, `text/brand`, `text/on-brand`                      | `--text-inverse` …                    | `text-fg-inverse`, `text-fg-brand`, `text-fg-on-brand`                                                                                          |
| `border/default`, `border/subtle`, `border/strong`, `border/brand` | `--border-default` …                  | `border-line`, `border-line-subtle`, `border-line-strong`, `border-line-brand`                                                                  |
| `action/primary`, `-hover`, `-pressed`                             | `--action-primary` …                  | `bg-action`, `hover:bg-action-hover`, `active:bg-action-pressed`                                                                                |
| `action/secondary`, `-hover`                                       | `--action-secondary` …                | `bg-action-secondary`, `hover:bg-action-secondary-hover`                                                                                        |
| `status/success`, `status/success-subtle` (also warning, error)    | `--status-success` …                  | `text-success`, `bg-success-subtle`                                                                                                             |
| `brand/50…900`, `neutral/0…950`                                    | `--brand-500`, `--neutral-900`        | `bg-brand-500`, `text-neutral-900`                                                                                                              |
| — (raw `#33c8cf` in the footer backdrop gradient)                  | `--accent-teal`                       | `bg-accent`, `to-accent/20` (decorative only)                                                                                                   |
| — (raw `#303a4d` on the Blog article table)                        | `--table-ink`                         | `text-table-ink`, `border-table-ink` (article tables only)                                                                                      |
| — (WhatsApp brand green on the floating chat button)               | `--whatsapp-base`                     | `bg-whatsapp` (WhatsApp button only)                                                                                                            |
| — (raw `#0c2445` → `#1e59ab` behind the ZATCA logo, About page)    | `--zatca-navy`, `--zatca-blue`        | `from-zatca-navy to-zatca-blue` (ZATCA product card only)                                                                                       |
| `font-size/2xs…4xl` (12 14 16 18 22 28 36 44 56)                   | `--font-size-md`                      | `text-2xs` … `text-4xl`                                                                                                                         |
| `space/2…96`                                                       | `--space-16`                          | default spacing scale (`p-4` = 16px, `gap-6` = 24px, `py-24` = 96px)                                                                            |
| `radius/sm md lg xl full` (6 10 16 24 pill)                        | `--radius-md`                         | `rounded-sm` `rounded-md` `rounded-lg` `rounded-xl` `rounded-full`                                                                              |
| `Shadow/xs sm md lg`                                               | `--shadow-md`                         | `shadow-xs` `shadow-sm` `shadow-md` `shadow-lg`                                                                                                 |
| `border/hairline`, `border/thick`                                  | `--border-hairline`, `--border-thick` | `border`, `border-2`                                                                                                                            |
| Text styles `EN/*` and `AR/*`                                      | —                                     | `text-display-lg` `text-display-md` `text-h1` … `text-h4` `text-body-lg/md/sm` `text-label-md/sm` `text-caption` `text-eyebrow` `text-subtitle` |

The default Tailwind colour palette is intentionally removed (`bg-blue-500` will not compile),
and the `text-*` size scale is replaced with the Figma one, so `text-sm` is 16px here.

## Icons

Figma exports live in `public/icons/` and are served at `/icons/...`:

- `shared/`: 17 icons used on two or more pages (nav chevron, arrows, globe, and the
  contact and social icons at 28px and 60px).
- `landing-page/`, `features/`, `about-us/`, `industries/`, `blog/`: icons used on one
  page only.

Icons are used as files: `<img src="/icons/shared/arrow-right-02.svg" alt="" class="size-4.5" />`,
never inlined as `<svg>` markup. Colour is baked into each file (Figma's single-colour exports
carry `currentColor`, which renders black inside `<img>`), so when a design needs the same glyph
in another colour, add a colour-variant file next to the original instead of styling it,
named after the colour (`arrow-right-02-white.svg`). Size with
`size-*` utilities (`size-4` = 16px, `size-4.5` = 18px); every file has a `viewBox`, and the
width/height attributes are only Figma's default export size.

## Deviations worth knowing

- `.btn-icon` (square, icon only) is a code-side addition for the hamburger / close
  controls; Figma draws those as ad-hoc 44 px frames rather than Button variants.
- Button heights are fixed at 32 / 48 / 56 px. Figma's `lg` resolves to 57.6 px because of
  its 1.2 line-height; 56 keeps the 4 px grid and makes EN and AR buttons the same height.
- Input height is fixed at 44 px (Figma: 43.6 px EN, 46 px AR).
- Secondary button hover adds the `action/secondary-hover` fill and brand text alongside the
  brand border Figma shows, since the tokens exist for exactly that state.
- `--accent-teal` (#33c8cf) is a code-side primitive for the footer backdrop gradient; Figma uses
  the raw colour there with no variable. Add it to the design-system file if it spreads.
- `text-subtitle` (16px Medium, -4%, 24px leading in English; Body/Medium metrics in Arabic) has no
  Figma text style: the Retail, Manufacturing and Pharmaceuticals hero subtitles override
  Body/Medium by hand. Add the style to the design-system file if it spreads.
- `text-h2-sm` (24px SemiBold, 30px leading in both languages) has no Figma text style: phone frames
  set section titles at 24px by hand. Used for the feature connections title on phones; add the
  style to the design-system file if it spreads.
- `rounded-badge` (8), `rounded-cover` (19.33) and `rounded-cover-lg` (29) have no Figma radius
  variable: the Blog frames set them by hand on the "New" badge, the post card covers and the
  featured cover. Add them to the design-system file if they spread.
- `rounded-table` (12) has no Figma radius variable either: the Product Information frames set it
  by hand on their tables.
- The typography frames are labelled "Inter" and "Cairo", but every text style in the file
  uses Montserrat and IBM Plex Sans Arabic. The code follows the styles.
