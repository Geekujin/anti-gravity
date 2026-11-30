# cyber-deck fonts

Self-hosted web fonts for `cyber-deck.css`, loaded with `@font-face` from `../fonts/` relative to the stylesheet. Nothing is fetched from a third party.

| File | Family | Weight | Used for |
| --- | --- | --- | --- |
| `ChakraPetch-Medium.woff` | Chakra Petch | 500 | Display fallback weight |
| `ChakraPetch-SemiBold.woff` | Chakra Petch | 600 | Section titles, readouts |
| `ChakraPetch-Bold.woff` | Chakra Petch | 700 | Headings, nav brand |
| `Rajdhani-Medium.woff` | Rajdhani | 500 | Body text |
| `Rajdhani-SemiBold.woff` | Rajdhani | 600 | Body emphasis |
| `Rajdhani-Bold.woff` | Rajdhani | 700 | Buttons, tabs, labels |
| `ShareTechMono-Regular.ttf` | Share Tech Mono | 400 | Labels, code, data |

## Where they come from

All three families are from the Google Fonts repository (github.com/google/fonts) and are licensed under the SIL Open Font License 1.1. The licences are in this folder: `OFL-ChakraPetch.txt`, `OFL-Rajdhani.txt`, `OFL-ShareTechMono.txt`.

- **Chakra Petch** and **Rajdhani** are cut down to Latin, Latin Extended, punctuation, currency, arrows, maths and geometric shapes, and converted to WOFF. Neither has a Reserved Font Name, so this is allowed.
- **Share Tech Mono** has the Reserved Font Name "Share", and a cut-down file would count as a modified version, which could not keep that name. It ships as the original, unmodified TTF.

## Updating

Replace a file with a newer release from the same source, keep the file name, and update its licence if it changed. If you add a weight, add an `@font-face` rule for it at the top of `v1/cyber-deck.css`.
