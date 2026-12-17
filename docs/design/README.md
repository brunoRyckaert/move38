# Design decisions

Mockups and alternatives explored for the site's look, kept for reference.
Nothing in `docs/` is built or deployed; only `src/` and `public/` end up on the site.

## Colour scheme: E2, blue to cyan with glow (chosen 17 December 2026)

| Round | Options | Picked |
|---|---|---|
| 1 | A Sunrise, B Ocean, C Berry | Ocean's blue, Berry's gradient |
| 2 | D blue to violet, E blue to cyan, F blue to magenta | E |
| 3 | E, E1 brighter, E2 glow and gradient headlines, E3 coral spark | **E2** |

- `palettes/*.png`: screenshots of each option (home page and a post).
- `palettes/css/*.css`: the overrides used to make each mockup, layered on top of `src/styles/global.css`.
  Sunrise (A) is the full stylesheet in the commit "WIP: vibrant colour scheme (Sunrise)".
- `palettes/chosen-e2-light-dark.png`: the chosen scheme in light and dark mode.

## Icon: M2, numbered stones on navy to blue (chosen 17 December 2026)

Black 37 and the white 38 reply, numbered the way Go game records label stones.
In game 2 AlphaGo played black, so Move 37 was a black stone and Lee Sedol's Move 38 was white.

| Round | Options | Picked |
|---|---|---|
| 1 | 1 board corner, 2 gradient board, 3 two stones, 4 "38" monogram, 5 ripple, 6 next move | Go elements and the 38 |
| 2 | 7 numbered stones, 8 the 38 stone, 9 stone 8, 10 38 on the board, 11 reply in the corner, 12 badge | 7 |
| 3 | 7, 7a to 7e | 7c and 7d |
| 4 | M1 to M4, mixes of 7c and 7d | **M2** |

- `icons/roundN.png`: each round, shown at 96, 32 and 16 px on light and dark.
- `icons/concepts-roundN.html`: the SVG source of every concept; open in a browser.
- The chosen icon lives in `src/components/Logo.astro` and `public/favicon.svg`.
