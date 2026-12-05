# Application Shell Templates

A [SpyneJS](https://spynejs.com) application shell whose design is a theme. The
pages, the navigation, the page items and the components are written once, under
class names and custom properties that belong to no design system, and a theme
decides how all of it looks.

It comes with three themes:

- **Carbon-based**, the default, which draws the shell in the manner of IBM's
  [Carbon Design System](https://carbondesignsystem.com), with its colors read from
  Carbon's source.
- **Material**, which draws the same shell in
  [Material Design 3](https://m3.material.io), from Material's own design tokens.
- **Example**, a few lines that start from the default and change eight values,
  one component and nothing else, to show what a small theme is.

Material Design is an open-source design system created by Google, and Carbon is an
open-source design system created by IBM. This project is an independent work. It is
not affiliated with or endorsed by either. See [NOTICE.md](NOTICE.md).

The core began as the
[Material template](https://github.com/spynejs/application-shell-material). For the
Shell in its own design, see
[application-shell](https://github.com/spynejs/application-shell).

## How it is put together

| Part | Where | What it is |
| --- | --- | --- |
| The base | `src/app`, `src/scss` | Everything any design system has: the app's frame, its pages and page items, and its components. It reads a theme and names no design system. |
| A theme | `themes/` | How the base looks. A file of values, and styles of its own where values are not enough. |
| A pack | `src/packs/` | What one design system has and the base does not. A theme names the packs it uses. |

The two packs are `material`, which is Material's floating action button,
navigation bar and navigation rail, and `material-symbols`, which is the icons. The
Material theme uses both. The default theme uses the icons only, so it has no
floating action button and no bottom bar.

## Themes

One theme is built at a time: a site's stylesheet carries one theme, in its light
and dark schemes.

```bash
npm run theme               # build the default theme, the Carbon-based one
npm run theme -- material   # build the Material theme
npm run theme -- example    # build the example theme
```

That writes five files, which are generated and not edited by hand: the values the
styles read, the theme's own styles, the theme's packs for the styles and for the
app, and what the theme makes of each component (below). Then `npm start` or
`npm run build` as usual. The repository is committed with the default theme built.

A theme can say three kinds of thing about a component:

- **Values**, in `themes/<name>.theme.json`: a component's sizes, spaces, corners,
  colors and type.
- **A way of drawing**, where the base offers a choice. A text field's label rests
  inside the field or stands over it; its line runs round it or under it. These are
  values too, which the base's styles branch on.
- **Styles of its own**, in `themes/<name>/styles/`, for the same classes the base
  draws, loaded after the base's.

### The contract

A theme's colors are 39 roles under neutral names, such as `--spyne-color-surface`,
`--spyne-color-text`, `--spyne-color-accent` and `--spyne-color-danger`, each in a
light and a dark value. Type, corners, motion and elevation have names of the same
kind: `--spyne-type-body-large-size`, `--spyne-radius-medium`.

A theme need not give them all. A theme starts from the default, or from the theme
it names (`"extends"`), and can give a few values (`"minimum"`): `surface`, `text`,
`accent`, `danger`, `font-brand`, `font-plain`, `radius` and `size-control`. Each
is optional, and one left out is the theme's it starts from: a theme that gives an
accent and two typefaces is the default with those changed, corners and all.
`scripts/build-theme.mjs` works the roles a color decides out of it, and, where a
radius is given, scales every corner by it. Any role a theme writes out stands
over the one worked out.

`themes/example.theme.json` is the small theme to read. The default theme's file,
`themes/carbon.theme.json`, is whole (`"standalone"`): it holds every value and
starts from nothing, and [`themes/carbon/NOTES.md`](themes/carbon/NOTES.md) says
which Carbon token each role takes and where it departs from Carbon.
`npm run theme -- <name> --standalone` writes any theme's file out whole.

### What a theme makes of each component

`themes/catalog.json` lists the components of the core, the same for every theme.
Building a theme writes `src/static/data/theme-status.json`, which gives each
component one of three statuses for that theme:

| Status | Meaning |
| --- | --- |
| `themed` | The theme says something of its own about it: values, or styles. |
| `default` | The theme says nothing, and the default theme draws it. |
| `disabled` | It is not in this theme: it belongs to a pack the theme does not use, or the theme turns it off (`"disabled"` in its file, with a reason). |

A gallery reads that file to mark what is the default's and to leave out what is
not there. The file also says what the theme is: its name, where its values
are from, the theme it starts from, its packs, and the few values where it gives
them.

The Material theme's file is not written by hand. `npm run theme:extract` reads
Material's design tokens from
[`@material/web`](https://github.com/material-components/material-web) 2.5.0 and
writes `themes/material.theme.json`, and the Material pack's own values to
`src/packs/material/tokens.json`. A theme that uses a pack has the pack's values
for it, and may write its own over them.

## What the base has

Each is plain markup and styles in this repository, with nothing imported to draw
it.

- _Actions:_ buttons (five styles, five sizes, two shapes), button groups and icon
  buttons.
- _Communication:_ badges, progress indicators (a line and a ring), the snackbar
  with an action, and tooltips.
- _Containment:_ cards, the carousel, dialogs, bottom and side sheets, lists and
  dividers.
- _Navigation:_ the app bar, the navigation drawer, tabs and search.
- _Selection:_ checkboxes, radio buttons, switches, chips, sliders, menus and the
  date picker.
- _Text inputs:_ text fields with a label, supporting text, icons and an error
  line, and the select field.
- _Others:_ an accordion, a table, a footer with columns of links, and a skip link.

Motion is plain: one page fades out and the next fades in, a press is a layer that
fades in, and a visitor's request for reduced motion is followed.

## Requirements

Node.js 18 or newer.

## Getting started

```bash
npm install
npm start
```

`npm start` runs the webpack dev server with hot reload.

## Scripts

| Script | Description |
| --- | --- |
| `npm start` | Development server with hot reload; debug on, with the CMS and the console |
| `npm run build` | Production build into `dist/`; debug off, no CMS and no console |
| `npm run build:static` | The build to deploy: the production build, and one HTML file for each page |
| `npm run build:static:full` | Optional: draws in a browser the pages the static build reports as incomplete |
| `npm run theme` | Build a theme: `npm run theme -- <name>`, or the default theme with no name |
| `npm run theme:extract` | Write the Material theme's file, and the Material pack's values, from Material's design tokens |
| `npm test` | Unit tests via Web Test Runner |
| `npm run lint` | ESLint |
| `npm run lint:fix` | ESLint with autofix |
| `npm run format` | Prettier over `src/` |

Under `npm start`, ctrl+alt+p turns the CMS and the console off for the browser tab, and the same keys turn them on again.

## Structure

```
src/
  app/
    channels/      Channels: event flow and application state
    components/    ViewStreams: nav, pages, page items, UI elements
    traits/        SpyneTraits: reusable behavior
  packs/           What a theme has beyond the base
  scss/            The base's styles, and the generated theme values
  static/          Data, fonts, and images
  index.js         Application entry: config, channel registration, root view
themes/            A file of values per theme, and a theme's own styles
scripts/           The theme builder and the Material extractor
```

SpyneJS separates rendering (`ViewStream`), event flow (`Channel`), and
behavior (`SpyneTrait`). Components are organized by those roles and not by
feature.

## Content

Page content is read from `src/static/data/app.model.json` through a
`ChannelFetch`. Editing that file changes the rendered pages without touching
component code.

## Deployment

`npm run build:static` writes the site to deploy into `dist/`: the single-page
application, and beside it one HTML file for each page with that page's own
title, description and text, so that search engines, link previews and agents
that do not run JavaScript read each page as its own. Set the site's address
first, as `site.url` in `src/static/data/app.model.json`.

A host must serve a page's own file where there is one, `index.html` for every
other application route, and static assets directly. See
[HOSTING.md](HOSTING.md) for the rule and for platform configuration.

## Images

The photographs in `src/static/imgs/` are placeholders from
[Pexels](https://www.pexels.com), provided under the
[Pexels License](https://www.pexels.com/license/). They are not covered by this
project's MIT license. If you keep them, you are responsible for following the
Pexels terms; if you replace them, remove the `photoCredit` entry from
`src/static/data/app.model.json` to drop the footer credit. See
[NOTICE.md](NOTICE.md) for details and photo credits.

## License

Source code: MIT — see [LICENSE](LICENSE). Photographs are excluded, and the
Material Design values, the Carbon values, the icons and the typeface come under
licenses of their own; see [NOTICE.md](NOTICE.md).
