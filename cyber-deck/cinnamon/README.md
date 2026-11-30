# cyber-deck for Cinnamon

A Cinnamon desktop theme in the cyber-deck style: panels, menus and window frames in the Night palette.

**Matches:** cyber-deck v1.3 palette (Night).

## Status

The theme files haven't been added to this folder yet. When they are, they go here as the theme folder Cinnamon expects (`cinnamon/cinnamon.css` plus its assets), with an install note below.

## Colours

Take every colour from the Palette section of the docs (https://style.rogues.nexus/cyber-deck/#palette), Night column. Don't copy colours from screenshots or from the stylesheet's comments.

| Role | Variable | Night |
| --- | --- | --- |
| Desktop and panel ground | `--cd-bg` | `#0C0708` |
| Menus and popups | `--cd-surface-100` | `#160C0E` |
| Hover | `--cd-surface-300` | `#2B161A` |
| Text | `--cd-ink` | `#F2E9E6` |
| Secondary text | `--cd-ink-muted` | `#A39190` |
| Highlight, active window | `--cd-primary` | `#FF5A50` |
| Text on highlight | `--cd-on-primary` | `#0C0708` |
| Frames and separators | `--cd-line` | `#9A3B34` |
| Focus, links | `--cd-accent` | `#4FF3F9` |

## Fonts

Use the files in `../fonts/`: Rajdhani for interface text, Chakra Petch for titles, Share Tech Mono for the clock and terminal.

## Keeping it in sync

When the cyber-deck palette changes, update this theme and the **Matches** line above, as step 3 of "Keeping copies in sync" in `../README.md`.
