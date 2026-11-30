# cyber-deck

A neo-militarist interface style with a touch of kitsch: red line-frames on warm black, asymmetric cut corners, hanging header tabs, edge bars, rulers and serials, with a cyan scanner accent.

- Docs: https://style.rogues.nexus/cyber-deck/
- Release notes: https://style.rogues.nexus/cyber-deck/v1/

```html
<link rel="stylesheet" href="https://style.rogues.nexus/cyber-deck/v1/cyber-deck.css">
<html class="cd" data-theme="night">   <!-- or "hazard", "signal" -->
```

- **Themes:** `night` (default): red on warm black. `hazard`: black on warning yellow, with deep red kept for errors and danger states only. `signal`: Anti-Gravity's Signal red (`#FF2A3D`) on a neutral void black. `data-theme` works on any element, so one panel can run a different theme.
- **Plain HTML:** inside a `.cd` root, headings, text, lists, quotes, code, tables, every form control, progress and meter, details and dialog are styled with no classes. Element styles use `:where()`, so any class you add wins.
- **Components** (`cd-` prefix): panel (header tab, edge bar, serial, foot), section header and index badge, card with selection brackets, button, tag, field, meter, alert, tabs, readout, nav bar, ruler, marker, data block, barcode.
- **Page layout:** `cd-shell` draws a ruler down each edge of the page with no extra markup; `cd-shell__main`, `cd-hero` (`__bar`, `__foot`), `cd-lede`, `cd-footer` and `cd-nav--sticky` cover the rest, so pages need no layout CSS of their own.
- **Utilities:** `cd-container`, `cd-stack`, `cd-row`, `cd-grid`, `cd-text-*`, `cd-surface-*`, `cd-sr-only`, `cd-boot`.
- **Decoration** (serials, rulers, data blocks, barcodes) is visual only: mark it `aria-hidden="true"`.

## Layout

```
cyber-deck/
  README.md           This file
  index.html          Docs: getting started and every element, with live examples and code
  v1/
    cyber-deck.css    The stylesheet
    index.html        Release notes for v1: new, changed, fixed
```

## Where it comes from

The master copy of cyber-deck's tokens and components is the **cyber-deck design system on Claude**. `v1/cyber-deck.css` here is built from it (tokens for both themes, then base elements, components and utilities). Make changes there first, rebuild the file, then bring it in as a pull request. Don't hand-edit `v1/cyber-deck.css` here, or the next rebuild will overwrite it.

## Releasing a change

**Non-breaking** (fixes, new components, new variables):

1. Rebuild `v1/cyber-deck.css` from the design system and bump the version in its header comment (`v1.1` > `v1.2`).
2. Add a section to the top of `v1/index.html` with tagged entries (New, Changed, Fixed).
3. Update the version in the docs (`index.html`: header bar, Versions table, footer), in the release notes' footer, on the cyber-deck card in the site's front page (`/index.html`) and in the root README.
4. If the change adds an element, add a `.spec` block for it to `index.html`. Code snippets are generated from the live example automatically.
5. Commit to a branch, open a pull request, check the docs in all three themes and at phone width, then merge.

**Breaking** (renamed or removed classes, changed markup):

1. Add `v2/` beside `v1/` and leave `v1/` alone apart from critical fixes.
2. Write `v2/index.html` with the breaking changes and a migration table.
3. Point the docs (`index.html`) at `v2/cyber-deck.css`, add v2 to its Versions table and mark v1 as Maintained. Update the address and version on the front page and in the root README.

## Rules for this stylesheet

The [repo-wide rules](../README.md#rules-for-every-stylesheet) apply. Specific to cyber-deck:

- The last line must stay `:root { --cd-loaded: 1; }`.
- Every theme's text pairings must stay at 4.5:1 or better; check all three after any colour change.
