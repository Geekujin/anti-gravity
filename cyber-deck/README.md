# cyber-deck

A neo-militarist interface style with a touch of kitsch: red line-frames on warm black, asymmetric cut corners, hanging header tabs, edge bars, rulers and serials, with a cyan scanner accent.

- Docs: https://style.rogues.nexus/cyber-deck/
- Release notes: https://style.rogues.nexus/cyber-deck/v1/
- Palette (master colour values): https://style.rogues.nexus/cyber-deck/#palette

This repo is the master copy of cyber-deck. The stylesheet, its fonts and the palette in the docs are the source for everything else built in the style. Every other copy is derived from them.

```html
<link rel="stylesheet" href="https://style.rogues.nexus/cyber-deck/v1/cyber-deck.css">
<html class="cd" data-theme="night">   <!-- or "hazard", "signal" -->
```

- **Themes:** `night` (default): red on warm black. `hazard`: black on warning yellow, with deep red kept for errors and danger states only. `signal`: Anti-Gravity's Signal red (`#FF2A3D`) on a neutral void black. `data-theme` works on any element, so one panel can run a different theme.
- **Plain HTML:** inside a `.cd` root, headings, text, lists, quotes, code, tables, every form control, progress and meter, details and dialog are styled with no classes. Element styles use `:where()`, so any class you add wins.
- **Components** (`cd-` prefix): panel (header tab, edge bar, serial, foot), section header and index badge, card with selection brackets, button, tag, field, switch, meter, alert, toast, spinner, tabs, breadcrumbs, pager, accordion, readout, nav bar, ruler, marker, data block, barcode.
- **Page layout:** `cd-shell` draws a ruler down each edge of the page with no extra markup; `cd-shell__main`, `cd-hero` (`__bar`, `__foot`), `cd-lede`, `cd-footer` and `cd-nav--sticky` cover the rest, so pages need no layout CSS of their own.
- **Variables:** all start `--cd-` (`--cd-primary`, `--cd-space-4`, `--cd-font-mono`). Colours are set on the `.cd` root and themed elements, so they don't leak onto other pages. The unprefixed v1.0-1.2 names still read correctly until v2.
- **Fonts:** Chakra Petch, Rajdhani and Share Tech Mono, served from `fonts/`. Nothing loads from a third party.
- **Print and accessibility:** print styles, high-contrast (forced colours) support, reduced motion, `rem` font sizes.
- **Utilities:** `cd-container`, `cd-stack`, `cd-row`, `cd-grid`, `cd-text-*`, `cd-surface-*`, `cd-sr-only`, `cd-boot`.
- **Decoration** (serials, rulers, data blocks, barcodes) is visual only: mark it `aria-hidden="true"`.
- **Script (optional, since 1.5):** `v1/cyber-deck.js` adds a saved theme switcher (`select[data-cd-theme]`), `cd.status()`, `cd.busy()`, `cd.confirm()` and `cd.toast()`. Link it in the `<head>` after the stylesheet, without `defer`. The stylesheet never depends on it.

## Layout

```
cyber-deck/
  README.md           This file
  index.html          Docs: getting started, palette, every element, variables, print and accessibility
  v1/
    cyber-deck.css    The stylesheet (the master copy)
    cyber-deck.js     Optional helper script (theme, status, busy, confirm, toasts)
    index.html        Release notes for v1: new, changed, deprecated, fixed
  fonts/              Self-hosted web fonts and their OFL licences (see fonts/README.md)
  cinnamon/           Cinnamon desktop theme in the cyber-deck style (see cinnamon/README.md)
```

Icons are not part of cyber-deck. They live in their own design system, Iconic.

## Spin-offs

Anything else built in the cyber-deck style (desktop themes, app themes, dashboards) takes its colours from the **Palette** section of the docs and its type from `fonts/`. Each spin-off gets its own folder here with a README that says which cyber-deck version it matches.

| Spin-off | Folder | Matches |
| --- | --- | --- |
| Cinnamon desktop theme | `cinnamon/` | v1.3 palette |

## Releasing a change

**Non-breaking** (fixes, new components, new variables):

1. Edit `v1/cyber-deck.css` and bump the version in its header comment (`v1.4` > `v1.5`). Bump `v1/cyber-deck.js` (header comment and `cd.version`) to match, even if only one file changed.
2. Add a section to the top of `v1/index.html` with tagged entries (New, Changed, Deprecated, Fixed).
3. Update the version in the docs (`index.html`: header bar, Versions table, footer), in the release notes' footer, on the cyber-deck card in the site's front page (`/index.html`) and in the root README.
4. If the change adds an element, add a `.spec` block for it to `index.html`. Code snippets are generated from the live example automatically. If it adds or changes a colour, the Palette table must match.
5. Commit to a branch, open a pull request, check the docs in all three themes, at phone width, in print preview and in high-contrast mode, then merge.
6. Sync the copies (see below).

**Breaking** (renamed or removed classes, changed markup, removing the deprecated variable names):

1. Add `v2/` beside `v1/` and leave `v1/` alone apart from critical fixes.
2. Write `v2/index.html` with the breaking changes and a migration table.
3. Point the docs (`index.html`) at `v2/cyber-deck.css`, add v2 to its Versions table and mark v1 as Maintained. Update the address and version on the front page and in the root README.

## Keeping copies in sync

The CSS also lives outside this repo. Always copy **from** this repo, never into it:

1. `v1/cyber-deck.css` here is the source. Edit only this file.
2. The cyber-deck Design System on Claude: replace its CSS with the new file and note the version.
3. Spin-offs (`cinnamon/` and any others): if the palette changed, update them and the version in their README.
4. Any project that keeps a local copy instead of linking to the hosted file: replace its copy, and copy `fonts/` beside it.

If a change was made somewhere else first (for example, in the design system), bring it into this repo as a pull request, then sync outwards again.

## Rules for this stylesheet

The [repo-wide rules](../README.md#rules-for-every-stylesheet) apply. Specific to cyber-deck:

- The last line must stay `:root { --cd-loaded: 1; }`.
- `cyber-deck.js` stays optional: nothing in the stylesheet may need it. It sets text with `textContent` only, never `innerHTML`, and keeps everything on `window.cd`.
- Every theme's text pairings must stay at 4.5:1 or better; check all three after any colour change, and update the Palette table.
- New variables use the `--cd-` prefix. Font sizes and line heights use `rem`; breakpoints are 640px and 760px.
- Every new component needs a look in print and in high-contrast mode, with rules added to section 5 if it relies on clip-paths or backgrounds.
