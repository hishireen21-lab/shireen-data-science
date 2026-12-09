# Data Intelligence design system

The light theme pairs warm ivory and paper grain with emerald controls. The dark theme uses obsidian, forest surfaces, and restrained champagne details. Both use compact typography, scientific grid patterns, and quiet shadows. The portrait supplied by Shireen Khan is presented in an asymmetric hero beside abstract geometry. It is stored as an optimized WebP in `public/images/shireen-khan.webp` and served through Next Image with responsive widths and meaningful alternative text.

## Palette

The `$themes` Sass map in `src/styles/abstracts/_theme.scss` is authoritative. The mixin emits each key as `--color-<key>`.

| Tokens | Light | Dark |
|---|---|---|
| Background / secondary | #F7F6F0 / #EEEEE6 | #090D0C / #101815 |
| Surface / interactive | #FFFEFA / #E5ECE6 | #17231F / #1D2C26 |
| Accent / hover / secondary | #185C46 / #104735 / #927039 | #C8A96B / #DFC28A / #245C49 |
| Highlight | #236B51 | #75B99A |
| Text / secondary / muted | #14251D / #52645A / #596B60 | #F2EEE5 / #A4B3AA / #87978E |
| Border / strong / interactive outline | #D5DED5 / #A9BBAE / #718578 | #293A32 / #405348 / #65796E |
| Button / hover / text | #185C46 / #104735 / #FFFEFA | #75B99A / #98CFB5 / #090D0C |
| Focus | #185C46 | #75B99A |
| Atmosphere / texture / grid | Green .17 / warm neutral .11 / green .15 | Forest .30 / neutral .10 / emerald .14 |
| Graphics / secondary | Emerald .25 / gold .33 | Emerald .30 / gold .35 |
| Shadow / raised | Forest .13 / .22 | Black .24 / .46 |

Link, active, overlay, selection, and scrollbar tokens derive from the active palette. Print uses a shared set of definition tokens for white paper, dark text, and neutral rules. Next compiles the dark map directly for the search and social sharing image.

The root defaults to light and uses a CSS media query for dark when no theme attribute is present. Explicit root attributes apply the corresponding palette and native color scheme. Components consume semantic variables. To customize, edit the maps, rebuild, and verify both themes and printed output. In particular, check body text, secondary text, buttons, hover, focus, and selected states against their actual surfaces. Use a minimum 4.5:1 for ordinary text, 3:1 for large text, and 3:1 for essential control boundaries or indicators.

## Typography and components

Manrope is the primary family for body copy and display text, bundled through `next/font/local`. Technical labels use a system monospace stack. The typography partial defines fluid display scales, and the variables partial defines spacing, the header height, gutters, stacking, and content width. The shared breakpoints are 48, 64, and 80 rem. Grids can expand earlier where the content fits.

Use shared containers, heading styles, and the solid and outline action link variants. Keep controls at least 44 px high where available. The header theme control displays the saved preference with a Lucide icon, label, and selected check. Its footprint stays fixed before hydration. Tab, Enter, Space, and Escape provide keyboard operation.

## Textures

The `data-grid` and `paper-grain` mixins in `src/styles/utilities/_textures.scss` use low-contrast CSS gradients driven by theme tokens. Keep textures on supporting surfaces or pseudo-elements and away from copy. The portrait frame uses a grid and abstract orbits. Project motifs use simple CSS geometry and Lucide icons with theme-derived colors. Decorations are hidden from assistive technologies and represent no datasets, metrics, or actual project outputs.
