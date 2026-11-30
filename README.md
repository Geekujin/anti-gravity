# style.rogues.nexus

Neo-cyberpunk stylesheets for websites, dashboards and small tools, served at **https://style.rogues.nexus/**. Each style is one CSS file: link it, add one class, and plain HTML picks up the look. No framework, no build step, no JavaScript required.

## The styles

| Style | Look | Stylesheet | Docs |
| --- | --- | --- | --- |
| **Anti-Gravity** v2.4 | Wide display type, chamfered plates, one swappable highlight colour. Dark and light themes. | `/anti-gravity/v2/anti-gravity.css` | [Docs](https://style.rogues.nexus/anti-gravity/), [README](anti-gravity/README.md) |
| **cyber-deck** v1.3 | Neo-militarist red line-frames, cut corners, header tabs, rulers and serials. Night, Hazard and Signal themes. | `/cyber-deck/v1/cyber-deck.css` | [Docs](https://style.rogues.nexus/cyber-deck/), [README](cyber-deck/README.md) |

Anti-Gravity also has an [Obsidian theme](obsidian/README.md).

## Using a style

1. **Link the stylesheet** in your page's `<head>`. Link the hosted file to get fixes automatically, or download it and keep a local copy.
2. **Opt the page in** with the style's root class. Plain headings, text, tables and forms inside it pick up the look.
3. **Pick a theme** with `data-theme` on `<html>`, then use the style's prefixed classes for components.

**Anti-Gravity**

```html
<link rel="stylesheet" href="https://style.rogues.nexus/anti-gravity/v2/anti-gravity.css">
<html data-theme="dark" data-accent="signal">
<body class="ag">
```

**cyber-deck**

```html
<link rel="stylesheet" href="https://style.rogues.nexus/cyber-deck/v1/cyber-deck.css">
<html class="cd" data-theme="night">
```

| | Anti-Gravity | cyber-deck |
| --- | --- | --- |
| Root class | `ag` on `<body>` | `cd` on `<html>` or `<body>` |
| Themes | `dark`, `light`, or none to follow the device | `night` (default), `hazard`, `signal` |
| Highlight | `data-accent`: signal, neon, jensen, 2077, hack, gibson | Fixed: red, with cyan for focus and data |
| Class prefix | `ag-` | `cd-` |
| Variable prefix | `--ag-` | `--cd-` |
| Load check | `--ag-loaded: 1` | `--cd-loaded: 1` |

Use one style per page. Styles set `data-theme` on `<html>` with their own values, and they aren't designed to be mixed.

### Versions and updates

Every address carries a major version (`/anti-gravity/v2/`, `/cyber-deck/v1/`). Fixes and additions land in that file, and linked sites pick them up within about 10 minutes (GitHub Pages' cache). A breaking change gets a new folder and the old one stays where it is. Each style's README and release notes say what changed.

### Catching a cut-off download

Each stylesheet's last line sets a marker on `:root`. If it's missing, the file didn't load in full:

```js
const css = getComputedStyle(document.documentElement);
if (css.getPropertyValue('--cd-loaded').trim() !== '1') { /* reload, or use a local copy */ }
```

## Layout

```
/
  index.html        Front page: an overview of every style and how to use it
  README.md         This file
  CNAME             style.rogues.nexus
  LICENSE           MIT
  .nojekyll         Serve files as-is (no Jekyll processing)
  anti-gravity/     Anti-Gravity: docs, v2 stylesheet and release notes (see its README)
  cyber-deck/       cyber-deck: docs, v1 stylesheet, release notes, fonts and spin-offs (see its README)
  obsidian/         Anti-Gravity theme for Obsidian
  v2/               LEGACY Anti-Gravity address, forwards to anti-gravity/v2/
```

One folder per style, one subfolder per major version. Style-specific details (releasing, syncing copies, legacy addresses) live in each style's README.

## Rules for every stylesheet

- Keep the file **pure ASCII**. Write any other character as a CSS escape (`"\25B8 "`), and in HTML as an entity (`&#x25B8;`).
- The last line sets a load marker, `:root { --<prefix>-loaded: 1; }`. Pages use it to detect a cut-off download. Keep it last.
- Comments describe the style as neo-cyberpunk and name no games, brands or other sites.
- Public pages carry the AI disclosure (below) and use generic, fictional examples.

## Adding a style

1. Create `<name>/v1/` with `<name>.css` and an `index.html` that shows every element.
2. Add `<name>/README.md` (how to use it, how to release it) and `<name>/index.html` that forwards to `v1/`.
3. Add a card for it to the front page (`/index.html`) and a row to the tables above.
4. Commit to a branch, open a pull request, check the pages, then merge.

## Setting up hosting (once)

1. Create a public GitHub repo named `anti-gravity` and push these files to `main`.
2. In the repo: Settings > Pages > Source: **Deploy from a branch**, branch `main`, folder `/ (root)`.
3. Settings > Pages > Custom domain: `style.rogues.nexus` (the `CNAME` file already sets it).
4. At Porkbun, add a DNS record for `rogues.nexus`:
   - Type `CNAME`, host `style`, answer `geekujin.github.io`
5. Once the DNS check passes, tick **Enforce HTTPS**.

## Protecting `main`

A push to `main` reaches every linked site within about 10 minutes, so:

- Settings > Branches > add a rule for `main`: **Require a pull request before merging**, and block force pushes.
- Optionally require signed commits. Merges made with GitHub's merge button are signed by GitHub.

## AI disclosure

AI was used in creating these stylesheets. Each style was designed and directed by a person, with an AI model (Claude, by Anthropic) helping to write the CSS, the documentation and the examples.

## Licence

MIT. See `LICENSE`.
