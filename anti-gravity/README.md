# Anti-Gravity

A neo-cyberpunk stylesheet: wide display type, chamfered plates and one swappable highlight colour.

- Docs: https://style.rogues.nexus/anti-gravity/
- Release notes: https://style.rogues.nexus/anti-gravity/v2/
- Obsidian theme: https://style.rogues.nexus/anti-gravity/obsidian/ (see [`obsidian/README.md`](obsidian/README.md))

This repo is the master copy of `anti-gravity.css`. Every other copy is derived from it.

```html
<link rel="stylesheet" href="https://style.rogues.nexus/anti-gravity/v2/anti-gravity.css">
<html data-theme="dark" data-accent="signal">   <!-- omit data-theme to follow the device -->
<body class="ag">
```

- Themes: `data-theme="dark"` or `"light"` on `<html>`, or leave it off to follow the device setting.
- Highlight: `data-accent` = `signal` (default), `neon`, `jensen`, `2077`, `hack` or `gibson`.
- Classes use the `ag-` prefix. The docs page shows every element with copyable markup.

## Layout

```
anti-gravity/
  README.md             This file
  index.html            Docs: getting started and every element, with live examples and code
  v2/
    anti-gravity.css    The stylesheet
    index.html          Release notes for v2: new, changed, deprecated, migration
  obsidian/             Anti-Gravity theme for Obsidian: install page, zip and README
v2/                     LEGACY: old address, kept while sites move over
  anti-gravity.css      Shim that @imports anti-gravity/v2/anti-gravity.css
  index.html            Redirects to anti-gravity/v2/
obsidian/               LEGACY: old Obsidian theme address
  index.html            Redirects to anti-gravity/obsidian/
```

The docs page used to be the site's front page. Old links such as `style.rogues.nexus/#forms` are forwarded to `/anti-gravity/#forms` by a small script on the new front page.

## Legacy `/v2/` address

Sites first linked to `https://style.rogues.nexus/v2/anti-gravity.css`. That file is now a one-line shim that `@import`s `anti-gravity/v2/anti-gravity.css`, so those sites keep working and keep getting fixes. Never edit the shim. Once every site links to `/anti-gravity/v2/`, delete the root `v2/` folder and its row in the Versions table on the docs page.

## Legacy `/obsidian/` address

The Obsidian theme used to live at `https://style.rogues.nexus/obsidian/`. It moved under `anti-gravity/` so each style keeps its own spin-offs (cyber-deck's will go in `cyber-deck/obsidian/`). The old address is now a page that forwards to the new one, keeping any `#section` link. The old direct zip link (`/obsidian/Anti-Gravity-obsidian.zip`) no longer works: GitHub Pages can't redirect a file, so link to the install page rather than the zip.

## Releasing a change

**Non-breaking** (fixes, new elements, new variables, new highlights):

1. Edit `anti-gravity/v2/anti-gravity.css` and bump the version in its header comment (`v2.3` > `v2.4`).
2. Add a section to the top of `anti-gravity/v2/index.html` with tagged entries (New, Changed, Deprecated).
3. Update the version in the footer of both pages, in the Versions table in `anti-gravity/index.html`, and on the Anti-Gravity card in the site's front page (`/index.html`).
4. If the change adds an element, add a `.spec` block for it to `anti-gravity/index.html`. Code snippets are generated from the live example automatically.
5. Commit to a branch, open a pull request, check the result, then merge.
6. Sync the copies (see below).

**Breaking** (renamed or removed classes, changed markup, removed deprecated aliases):

1. Copy `anti-gravity/v2/` to `anti-gravity/v3/` and make the changes there. Leave `anti-gravity/v2/` alone apart from critical fixes.
2. Write `anti-gravity/v3/index.html` with the breaking changes and a migration table.
3. Point `anti-gravity/index.html` at `v3/anti-gravity.css`, add v3 to its Versions table and mark v2 as Maintained.
4. Update the address and version on the front page (`/index.html`) and in the root README.

## Keeping copies in sync

The CSS also lives outside this repo. Always copy **from** this repo, never into it:

1. `anti-gravity/v2/anti-gravity.css` here is the source. Edit only this file.
2. The Anti-Gravity Design System on Claude: replace `components/bundle.css` with the new file and note the version.
3. Any project that keeps a local copy instead of linking to the hosted file: replace its copy.

If a change was made somewhere else first (for example, in the design system), bring it into this repo as a pull request, then sync outwards again.

## Rules for this stylesheet

The [repo-wide rules](../README.md#rules-for-every-stylesheet) apply. Specific to Anti-Gravity:

- The last line must stay `:root { --ag-loaded: 1; }`.
