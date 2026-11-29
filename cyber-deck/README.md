# cyber-deck

A neo-militarist interface style with a touch of kitsch: red line-frames on warm black, asymmetric cut corners, hanging header tabs, edge bars, rulers and serials, with a cyan scanner accent.

- Template page: https://style.rogues.nexus/cyber-deck/v1/
- `https://style.rogues.nexus/cyber-deck/` forwards to the current version.

```html
<link rel="stylesheet" href="https://style.rogues.nexus/cyber-deck/v1/cyber-deck.css">
<html class="cd" data-theme="night">   <!-- or data-theme="hazard" -->
```

- **Themes:** `night` (default): red on warm black. `hazard`: black on warning yellow, with deep red kept for errors and danger states only.
- **Plain HTML:** inside a `.cd` root, headings, text, lists, quotes, code, tables, every form control, progress and meter, details and dialog are styled with no classes. Element styles use `:where()`, so any class you add wins.
- **Components** (`cd-` prefix): panel (header tab, edge bar, serial, foot), section header and index badge, card with selection brackets, button, tag, field, meter, alert, tabs, readout, nav bar, ruler, marker, data block, barcode.
- **Utilities:** `cd-container`, `cd-stack`, `cd-row`, `cd-grid`, `cd-text-*`, `cd-surface-*`, `cd-sr-only`, `cd-boot`.
- **Decoration** (serials, rulers, data blocks, barcodes) is visual only: mark it `aria-hidden="true"`.

## Layout

```
cyber-deck/
  README.md           This file
  index.html          Redirects to the current version
  v1/
    cyber-deck.css    The stylesheet
    index.html        Template page: every element and component, live, with a theme toggle
```

## Where it comes from

The master copy of cyber-deck's tokens and components is the **cyber-deck design system on Claude**. `v1/cyber-deck.css` here is built from it (tokens for both themes, then base elements, components and utilities). Make changes there first, rebuild the file, then bring it in as a pull request. Don't hand-edit `v1/cyber-deck.css` here, or the next rebuild will overwrite it.

## Releasing a change

**Non-breaking** (fixes, new components, new variables):

1. Rebuild `v1/cyber-deck.css` from the design system and bump the version in its header comment (`v1.0` > `v1.1`).
2. Update the version in the template page (`v1/index.html`: hero marker and footer) and on the cyber-deck card in the site's front page (`/index.html`).
3. Commit to a branch, open a pull request, check the template page in both themes, then merge.

**Breaking** (renamed or removed classes, changed markup):

1. Add `v2/` beside `v1/` and leave `v1/` alone apart from critical fixes.
2. Point `cyber-deck/index.html` at `v2/`, and update the address and version on the front page and in the root README.

## Rules for this stylesheet

The [repo-wide rules](../README.md#rules-for-every-stylesheet) apply. Specific to cyber-deck:

- The last line must stay `:root { --cd-loaded: 1; }`.
- Hazard's text pairings must stay at 4.5:1 or better; check them after any colour change.
