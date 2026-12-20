# Notice

The MIT license in [LICENSE](LICENSE) covers this project's source code. It does
**not** cover the photographs in `src/static/imgs/`, and the Material Design values,
the Carbon values, the Tailwind CSS values, the icons and the typeface come under licenses of their own. All
are set out below.

## Material Design

The Material theme follows [Material Design 3](https://m3.material.io), an
open-source design system created by Google. It is an independent implementation, and
is not affiliated with or endorsed by Google.

The design tokens and the icons below are under the Apache License 2.0. A copy of it is
in `src/static/fonts/licenses/Apache-2.0.txt`, beside the typeface's, and a build
carries it with them.

- **Design tokens.** The colours, type styles, corners, durations and component
  measurements are read at build time from
  [`@material/web`](https://github.com/material-components/material-web) 2.5.0,
  copyright Google LLC, under the
  [Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0). The package is a
  development dependency: `npm run theme:extract` reads its values into
  `themes/material.theme.json`, they are compiled into the stylesheet, and none of its
  code runs in the built application.
- **Typeface.** Roboto is served from `src/static/fonts/` under the SIL Open Font
  License 1.1. The license is in `src/static/fonts/licenses/Roboto.OFL.txt`.
- **Icons.** The shapes in `src/packs/material-symbols/icon-shapes.js` and
  `icon-shapes-filled.js` beside it are
  [Material Symbols](https://fonts.google.com/icons) icons, copyright Google LLC, under the
  [Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0). Each is taken
  unchanged from the SVG of its name in
  [`google/material-design-icons`](https://github.com/google/material-design-icons)
  at commit `10ecc14`. The shapes are compiled into the application's script.

## Carbon

The Carbon-based theme is modelled on the
[Carbon Design System](https://carbondesignsystem.com), an open-source design system
created by IBM. It is an independent work, and is not affiliated with or endorsed by
IBM.

Its colors are the values of Carbon's White and Gray 100 themes, and the sizes of its
components follow Carbon's own, read from
[`carbon-design-system/carbon`](https://github.com/carbon-design-system/carbon),
copyright IBM Corp., under the
[Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0). No code of Carbon's
is in this project: the values are written in `themes/carbon.theme.json` and the files
of `themes/carbon/styles/`, and compiled into the stylesheet when that theme is built.
[`themes/carbon/NOTES.md`](themes/carbon/NOTES.md) says which Carbon token each value
is, and where the theme departs from Carbon. The typeface the theme names,
[IBM Plex Sans](https://github.com/IBM/plex), copyright IBM Corp. with the reserved
font name "Plex", is served from `src/static/fonts/` under the SIL Open Font License
1.1: the Latin 1 subset of five weights, from `@ibm/plex-sans` 2.0.0, as published.
The license is in `src/static/fonts/licenses/IBMPlexSans.OFL.txt`.

## Tailwind CSS

The Gust theme, which is in progress, takes its values from the default theme of
[Tailwind CSS](https://tailwindcss.com), a framework by Tailwind Labs. It is an
independent work, and is not affiliated with or endorsed by Tailwind Labs.

Its colors, type sizes, corners, spaces and shadows are values of that default theme,
copied as published from the file `theme.css` of the npm package
[`tailwindcss`](https://github.com/tailwindlabs/tailwindcss) 4.3.5, copyright Tailwind
Labs, Inc., under the [MIT License](https://github.com/tailwindlabs/tailwindcss/blob/main/LICENSE).
The copy is `themes/gust/styles/_scales.scss`, which carries the license's notice in
full. No package, compiler, plugin or utility class of Tailwind CSS is in this project,
and none of its code runs in a build: the values are compiled into the stylesheet when
that theme is built. [`themes/gust/MAPPING.md`](themes/gust/MAPPING.md) says which
value each token takes.

Tailwind's theme names no typeface of its own, only the system's. Gust puts
[Inter](https://rsms.me/inter/) before that stack, which is this project's choice and
not a value of Tailwind's. Inter, copyright The Inter Project Authors, is served from
`src/static/fonts/` under the SIL Open Font License 1.1: the Latin subset of four
weights, from `inter-ui` 4.1.1, as published. The license is in
`src/static/fonts/licenses/Inter.OFL.txt`.

## Photographs

Files there whose names begin with `pexels-` are photographs from
[Pexels](https://www.pexels.com). They are provided under the
[Pexels License](https://www.pexels.com/license/) and the
[Pexels Terms of Service](https://www.pexels.com/terms-of-service/), and remain
the work of their photographers. They are included as **placeholders** so the
template renders with real imagery.

## If you keep the photos

You are responsible for following the Pexels License yourself. In short:

- Do not sell or redistribute the photos on their own, or on another stock-photo
  or wallpaper service.
- Do not show identifiable people in a bad light, or imply that a person or
  brand in a photo endorses your product. Do not present a pictured person as
  someone they are not.
- Do not use a photo as part of a trademark, logo, or business name.
- Check photos that show logos, brands, or recognisable people before using them
  commercially; Pexels does not guarantee that releases were obtained.

Read the full terms at the links above — this summary is not legal advice and
the Pexels terms can change.

## If you replace the photos

Swap in your own images, then remove the `photoCredit` entry from
`src/static/data/app.model.json`. The footer credit ("Photos provided by
Pexels") is rendered from that entry and disappears with it.

## Photograph credits

Applications generated with `spyne-cli create-app --prompt` also ship an
`image-manifest.json` at the project root, listing the photographer and Pexels
source page for every generated image.

Sample photographs shipped with this template:

| File | Photographer | Source |
| --- | --- | --- |
| `pexels-gosia-k-23254118-35356461.jpg` | Gosia K | https://www.pexels.com/photo/dramatic-silhouette-of-trees-against-a-cloudy-sky-35356461/ |
| `pexels-krivec-ales-580151.jpg` | Krivec Ales | https://www.pexels.com/photo/mountainous-valley-with-evergreen-forest-against-misty-sky-580151/ |
| `pexels-photo-1000445.jpeg` | Belle Co | https://www.pexels.com/photo/silhouette-photography-of-group-of-people-jumping-during-golden-time-1000445/ |
| `pexels-photo-1169754.jpeg` | Philippe Donn | https://www.pexels.com/photo/milky-way-illustration-1169754/ |
| `pexels-photo-1292115.jpeg` | eberhard grossgasteiger | https://www.pexels.com/photo/aerial-photography-of-pine-trees-1292115/ |
| `pexels-photo-2256041.jpeg` | not recorded | Pexels photo 2256041 (source page no longer available) |
| `pexels-photo-3184418.jpeg` | fauxels | https://www.pexels.com/photo/photo-of-people-near-wooden-table-3184418/ |
| `pexels-photo-3591557.jpeg` | Tomáš Malík | https://www.pexels.com/photo/close-up-photo-of-geological-formation-3591557/ |
