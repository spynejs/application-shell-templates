# The Carbon-based theme: what was checked, and where it departs

This theme is modelled on IBM's Carbon Design System v11 (Apache-2.0). It is not
Carbon and is not affiliated with or endorsed by IBM.

## What was checked against Carbon's source

Read on 2026-12-01 from `github.com/carbon-design-system/carbon`, branch `main`.

- **Colors**, light and dark: the White and Gray 100 themes in
  `packages/themes/tokens/themes/`, resolved through
  `packages/colors/tokens/colors.tokens.json`.
- **Sizes and drawing** of the button, tag, tabs, toggle, checkbox, radio button,
  modal, text input, tile, data table, slider and UI shell: the files of
  `packages/styles/scss/components/`.

## Which Carbon token each role takes

| Role | Carbon token | White | Gray 100 |
| --- | --- | --- | --- |
| `surface`, `surface-1` | `background` | `#ffffff` | `#161616` |
| `surface-2`, `surface-3` | `layer-01` | `#f4f4f4` | `#262626` |
| `surface-4` | `layer-hover-01` | `#e8e8e8` | `#333333` |
| `surface-5` | `layer-accent-01`, `layer-selected-01` | `#e0e0e0` | `#393939` |
| `surface-inverse` | `background-inverse` | `#393939` | `#f4f4f4` |
| `text` | `text-primary` | `#161616` | `#f4f4f4` |
| `text-muted` | `text-secondary` | `#525252` | `#c6c6c6` |
| `text-inverse` | `text-inverse` | `#ffffff` | `#161616` |
| `border` | `border-subtle-01` | `#c6c6c6` | `#525252` |
| `border-strong` | `border-strong-01`, `toggle-off` | `#8d8d8d` | `#6f6f6f` |
| `accent` | `button-primary` | `#0f62fe` | `#0f62fe` |
| `accent-text` | `link-primary` | `#0f62fe` | `#78a9ff` |
| `accent-container` | `highlight` | `#d0e2ff` | `#001d6c` |
| `danger` | `support-error` | `#da1e28` | `#fa4d56` |
| `success` | `support-success` | `#24a148` | `#42be65` |
| `warning` | `support-warning` | `#f1c21b` | `#f1c21b` |
| `info` | `support-info` | `#0043ce` | `#4589ff` |
| `focus-ring` | `focus` | `#0f62fe` | `#ffffff` |

Roles not in this table are worked out from these by `scripts/build-theme.mjs`.

## It is the default theme

This theme is the one built when none is named, and the one a theme starts from
when it names no other. Its file is whole: it holds every value, and starts from
nothing. It was written out from a theme that started from Material's, so the
values of the components it never restyled are still Material's numbers, with
this theme's colors and square corners:

- the badge, the carousel, the icon's size, the focus indicator, the footer's
  links and the skip link.

A theme that starts from this one and says nothing about a component gets what
is here, those included.

## Where it departs from Carbon

- **A line in the accent, in dark.** Carbon draws its links in `#78a9ff` and its
  interactive lines (a chosen tab's, a field's in focus) in `#4589ff`. The role
  list has one role for the accent as words or a line, `accent-text`, and it
  takes the link's color: a line in dark is a shade lighter than Carbon's.
- **The header.** It is dark in light and dark alike, with Gray 100's values.
  Carbon's header follows whatever theme it is placed in; a dark header on a light
  page is a common way to use it, not a rule of it.
- **Two colors of its own.** The second layer (`layer-02`: white in White,
  `#393939` in Gray 100) and the secondary button (`#393939`, and `#6f6f6f` in
  Gray 100) are not steps of the role list's one ladder of surfaces, so the theme
  keeps them itself, as `--carbon-layer-02` and `--carbon-secondary`
  (`styles/_layers.scss`). They are Carbon's values. A card, a field, a table's
  row and a search bar take the second layer where they stand on a page item;
  anything deeper than that is not layered.
- **The elevated button** has no counterpart in Carbon. It is drawn flat on the
  accent layer's gray.
- **The checkbox** is 18px. Carbon's is 16px. The core draws its mark for an 18px
  box.
- **The drawer's destinations** are 40px high. Carbon's side navigation items are
  32px.
- **A menu's chosen item** has the accent's quiet surface. Carbon's has a gray one
  with the accent's line at its edge.
- **IBM Plex Sans** is named and not bundled: where it is not installed the
  typeface falls back.
- **Sheets** have no component of Carbon's own to follow: they are drawn flat and
  square on its quiet surface.
- **The snackbar** is Carbon's toast without the colored line at its edge that
  says what kind of notice it is.
- **The calendar** keeps the core's size and its two selects for the month and
  the year.
