# Gust: which value each token takes

Written by a script that is not part of this template, from the values in
`styles/_scales.scss`. Do not edit it by hand.

Gust is a theme of the Application Shell templates that takes its values from
the default theme of Tailwind CSS 4.3.5: the file `theme.css` of the npm
package `tailwindcss`, under the MIT License, copyright Tailwind Labs, Inc. The
scales are copied as published into `styles/_scales.scss`. Gust is an
independent work. It is not affiliated with or endorsed by Tailwind Labs, and it
uses no Tailwind CSS package, compiler or utility class.

**Status: in progress.** It gives values to the tokens below and leaves every
other token as the default theme has it. 301 tokens are written here, and 12 scale values are read by the theme's own styles.

**Neutral: slate. Primary: indigo.**

How to read a row: the template's token; the value the theme's file holds; the
custom property that value has in Tailwind's theme; the scale; and, under
"Gap", what was done where the token has no counterpart in Tailwind's theme or
could not take its value as published. A row with nothing under "Gap" is the
published value, unchanged.

## Gaps

14 tokens take a nearest value or a value from no scale. They are marked in
the tables below and gathered here.

| Template token | What was done |
| --- | --- |
| `spyne-color-accent-2` | Tailwind's theme has no second accent: steps of the primary |
| `spyne-color-on-accent-2` | as accent-2 |
| `spyne-color-accent-2-container` | as accent-2 |
| `spyne-color-on-accent-2-container` | as accent-2 |
| `spyne-color-accent-3` | Tailwind's theme has no third accent: steps of the neutral |
| `spyne-color-on-accent-3` | as accent-3 |
| `spyne-color-accent-3-container` | as accent-3 |
| `spyne-color-on-accent-3-container` | as accent-3 |
| `spyne-font-brand` | Inter is put first, which Tailwind’s theme does not name; the rest is its stack |
| `spyne-font-plain` | Inter is put first, which Tailwind’s theme does not name; the rest is its stack |
| `spyne-type-label-small-size` | the scale has no step under xs (0.75rem): the smallest label shares it |
| `spyne-type-emphasized-label-small-size` | the scale has no step under xs (0.75rem): the smallest label shares it |
| `outlined-card.outline-width` | a line 1px wide: Tailwind has no scale of line widths |
| `outlined-text-field.outline-sides` | a way of drawing |

Six more things are not in that list:

- **Corners in px.** A corner inside a component's tokens is written in px, at
  16px to the rem (`--radius-md`, 0.375rem, is `6px`), because the core's
  styles do arithmetic on it with other px values. Spaces and heights are in px
  for the same reason. Each such row says so under "Gap".
- **Line heights as lengths.** Tailwind publishes a step's line height as a
  ratio of its size, and the template's token is a length that the core adds
  to other lengths. Each is written as the length the ratio comes to at its own
  step, which draws the same line.
- **Shadows.** The template's six elevation levels are each a height
  (`--spyne-elevation-level1` is `1px`), and the core draws a shadow from the
  height by a rule of its own. Tailwind's shadows are whole `box-shadow` values,
  so no elevation token can hold one. Gust leaves the six levels as the default
  theme has them, and its own styles give Tailwind's shadows to the components
  that have one ("In the theme's own styles", below). The gallery's Elevation
  page therefore shows the core's shadows, not these.
- **`none` and `full`.** `--spyne-radius-none` (0px) and `--spyne-radius-full`
  (9999px) have no step in Tailwind's corner scale, which has utilities for
  both and no value. They are the default theme's.
- **Lines.** A line round a card, a menu, the calendar and the elevated button,
  and the line under the app bar, are 1px wide, written as that in the theme's
  file and styles. Tailwind's theme has no scale of line widths.
- **Motion and state.** The template's durations, easings and state-layer
  opacities are the default theme's. Tailwind's theme has three easings and no
  durations or opacities to give them.

## Color

Each role takes one step for the light scheme and one for the dark.

| Template token | Light | Value | Dark | Value | Scale | Gap |
| --- | --- | --- | --- | --- | --- | --- |
| `--spyne-color-surface` | `--color-white` | `#fff` | `--color-slate-950` | `oklch(12.9% 0.042 264.695)` | color |  |
| `--spyne-color-surface-1` | `--color-white` | `#fff` | `--color-slate-950` | `oklch(12.9% 0.042 264.695)` | color |  |
| `--spyne-color-surface-2` | `--color-slate-50` | `oklch(98.4% 0.003 247.858)` | `--color-slate-900` | `oklch(20.8% 0.042 265.755)` | color |  |
| `--spyne-color-surface-3` | `--color-slate-50` | `oklch(98.4% 0.003 247.858)` | `--color-slate-900` | `oklch(20.8% 0.042 265.755)` | color |  |
| `--spyne-color-surface-4` | `--color-slate-100` | `oklch(96.8% 0.007 247.896)` | `--color-slate-800` | `oklch(27.9% 0.041 260.031)` | color |  |
| `--spyne-color-surface-5` | `--color-slate-200` | `oklch(92.9% 0.013 255.508)` | `--color-slate-700` | `oklch(37.2% 0.044 257.287)` | color |  |
| `--spyne-color-surface-inverse` | `--color-slate-800` | `oklch(27.9% 0.041 260.031)` | `--color-slate-100` | `oklch(96.8% 0.007 247.896)` | color |  |
| `--spyne-color-scrim` | `--color-black` | `#000` | `--color-black` | `#000` | color |  |
| `--spyne-color-shadow` | `--color-black` | `#000` | `--color-black` | `#000` | color |  |
| `--spyne-color-text` | `--color-slate-900` | `oklch(20.8% 0.042 265.755)` | `--color-slate-50` | `oklch(98.4% 0.003 247.858)` | color |  |
| `--spyne-color-text-muted` | `--color-slate-600` | `oklch(44.6% 0.043 257.281)` | `--color-slate-400` | `oklch(70.4% 0.04 256.788)` | color |  |
| `--spyne-color-text-inverse` | `--color-white` | `#fff` | `--color-slate-900` | `oklch(20.8% 0.042 265.755)` | color |  |
| `--spyne-color-border` | `--color-slate-200` | `oklch(92.9% 0.013 255.508)` | `--color-slate-800` | `oklch(27.9% 0.041 260.031)` | color |  |
| `--spyne-color-border-strong` | `--color-slate-500` | `oklch(55.4% 0.046 257.417)` | `--color-slate-500` | `oklch(55.4% 0.046 257.417)` | color |  |
| `--spyne-color-accent` | `--color-indigo-600` | `oklch(51.1% 0.262 276.966)` | `--color-indigo-500` | `oklch(58.5% 0.233 277.117)` | color |  |
| `--spyne-color-on-accent` | `--color-white` | `#fff` | `--color-white` | `#fff` | color |  |
| `--spyne-color-accent-container` | `--color-indigo-100` | `oklch(93% 0.034 272.788)` | `--color-indigo-950` | `oklch(25.7% 0.09 281.288)` | color |  |
| `--spyne-color-on-accent-container` | `--color-indigo-900` | `oklch(35.9% 0.144 278.697)` | `--color-indigo-200` | `oklch(87% 0.065 274.039)` | color |  |
| `--spyne-color-accent-text` | `--color-indigo-600` | `oklch(51.1% 0.262 276.966)` | `--color-indigo-400` | `oklch(67.3% 0.182 276.935)` | color |  |
| `--spyne-color-accent-2` | `--color-indigo-500` | `oklch(58.5% 0.233 277.117)` | `--color-indigo-400` | `oklch(67.3% 0.182 276.935)` | color | Tailwind's theme has no second accent: steps of the primary |
| `--spyne-color-on-accent-2` | `--color-white` | `#fff` | `--color-slate-950` | `oklch(12.9% 0.042 264.695)` | color | as accent-2 |
| `--spyne-color-accent-2-container` | `--color-indigo-50` | `oklch(96.2% 0.018 272.314)` | `--color-indigo-950` | `oklch(25.7% 0.09 281.288)` | color | as accent-2 |
| `--spyne-color-on-accent-2-container` | `--color-indigo-700` | `oklch(45.7% 0.24 277.023)` | `--color-indigo-300` | `oklch(78.5% 0.115 274.713)` | color | as accent-2 |
| `--spyne-color-accent-3` | `--color-slate-600` | `oklch(44.6% 0.043 257.281)` | `--color-slate-400` | `oklch(70.4% 0.04 256.788)` | color | Tailwind's theme has no third accent: steps of the neutral |
| `--spyne-color-on-accent-3` | `--color-white` | `#fff` | `--color-slate-950` | `oklch(12.9% 0.042 264.695)` | color | as accent-3 |
| `--spyne-color-accent-3-container` | `--color-slate-200` | `oklch(92.9% 0.013 255.508)` | `--color-slate-800` | `oklch(27.9% 0.041 260.031)` | color | as accent-3 |
| `--spyne-color-on-accent-3-container` | `--color-slate-800` | `oklch(27.9% 0.041 260.031)` | `--color-slate-200` | `oklch(92.9% 0.013 255.508)` | color | as accent-3 |
| `--spyne-color-danger` | `--color-red-600` | `oklch(57.7% 0.245 27.325)` | `--color-red-400` | `oklch(70.4% 0.191 22.216)` | color |  |
| `--spyne-color-on-danger` | `--color-white` | `#fff` | `--color-slate-950` | `oklch(12.9% 0.042 264.695)` | color |  |
| `--spyne-color-danger-container` | `--color-red-100` | `oklch(93.6% 0.032 17.717)` | `--color-red-950` | `oklch(25.8% 0.092 26.042)` | color |  |
| `--spyne-color-on-danger-container` | `--color-red-900` | `oklch(39.6% 0.141 25.723)` | `--color-red-200` | `oklch(88.5% 0.062 18.334)` | color |  |
| `--spyne-color-success` | `--color-green-600` | `oklch(62.7% 0.194 149.214)` | `--color-green-400` | `oklch(79.2% 0.209 151.711)` | color |  |
| `--spyne-color-warning` | `--color-amber-500` | `oklch(76.9% 0.188 70.08)` | `--color-amber-400` | `oklch(82.8% 0.189 84.429)` | color |  |
| `--spyne-color-info` | `--color-sky-600` | `oklch(58.8% 0.158 241.966)` | `--color-sky-400` | `oklch(74.6% 0.16 232.661)` | color |  |
| `--spyne-color-focus-ring` | `--color-indigo-600` | `oklch(51.1% 0.262 276.966)` | `--color-indigo-400` | `oklch(67.3% 0.182 276.935)` | color |  |
| `--spyne-color-field` | the role surface | `var(--spyne-color-surface)` | the role surface | `var(--spyne-color-surface)` | reference |  |

## Type

The fifteen type roles take steps of Tailwind's font-size scale, each with the
line height the scale gives that step. A role's emphasized form is the same
step at a heavier weight.

| Template token | Value | In Tailwind’s theme | Scale | Gap |
| --- | --- | --- | --- | --- |
| `--spyne-font-brand` | `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', 'Noto Sans', Arial, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol', 'Noto Color Emoji'` | `--font-sans` | font | Inter is put first, which Tailwind’s theme does not name; the rest is its stack |
| `--spyne-font-plain` | `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', 'Noto Sans', Arial, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol', 'Noto Color Emoji'` | `--font-sans` | font | Inter is put first, which Tailwind’s theme does not name; the rest is its stack |
| `--spyne-font-weight-regular` | `400` | `--font-weight-normal` | font-weight |  |
| `--spyne-font-weight-medium` | `500` | `--font-weight-medium` | font-weight |  |
| `--spyne-font-weight-bold` | `700` | `--font-weight-bold` | font-weight |  |
| `--spyne-type-display-large-size` | `3.75rem` | `--text-6xl` | text |  |
| `--spyne-type-display-large-line-height` | `3.75rem` | `--text-6xl--line-height` | text | as a length: the published ratio, `1`, of the step's size |
| `--spyne-type-display-large-tracking` | `-0.025em` | `--tracking-tight` | tracking |  |
| `--spyne-type-display-large-weight` | `600` | `--font-weight-semibold` | font-weight |  |
| `--spyne-type-emphasized-display-large-size` | `3.75rem` | `--text-6xl` | text |  |
| `--spyne-type-emphasized-display-large-line-height` | `3.75rem` | `--text-6xl--line-height` | text | as a length: the published ratio, `1`, of the step's size |
| `--spyne-type-emphasized-display-large-tracking` | `-0.025em` | `--tracking-tight` | tracking |  |
| `--spyne-type-emphasized-display-large-weight` | `700` | `--font-weight-bold` | font-weight |  |
| `--spyne-type-display-medium-size` | `3rem` | `--text-5xl` | text |  |
| `--spyne-type-display-medium-line-height` | `3rem` | `--text-5xl--line-height` | text | as a length: the published ratio, `1`, of the step's size |
| `--spyne-type-display-medium-tracking` | `-0.025em` | `--tracking-tight` | tracking |  |
| `--spyne-type-display-medium-weight` | `600` | `--font-weight-semibold` | font-weight |  |
| `--spyne-type-emphasized-display-medium-size` | `3rem` | `--text-5xl` | text |  |
| `--spyne-type-emphasized-display-medium-line-height` | `3rem` | `--text-5xl--line-height` | text | as a length: the published ratio, `1`, of the step's size |
| `--spyne-type-emphasized-display-medium-tracking` | `-0.025em` | `--tracking-tight` | tracking |  |
| `--spyne-type-emphasized-display-medium-weight` | `700` | `--font-weight-bold` | font-weight |  |
| `--spyne-type-display-small-size` | `2.25rem` | `--text-4xl` | text |  |
| `--spyne-type-display-small-line-height` | `2.5rem` | `--text-4xl--line-height` | text | as a length: the published ratio, `calc(2.5 / 2.25)`, of the step's size |
| `--spyne-type-display-small-tracking` | `-0.025em` | `--tracking-tight` | tracking |  |
| `--spyne-type-display-small-weight` | `600` | `--font-weight-semibold` | font-weight |  |
| `--spyne-type-emphasized-display-small-size` | `2.25rem` | `--text-4xl` | text |  |
| `--spyne-type-emphasized-display-small-line-height` | `2.5rem` | `--text-4xl--line-height` | text | as a length: the published ratio, `calc(2.5 / 2.25)`, of the step's size |
| `--spyne-type-emphasized-display-small-tracking` | `-0.025em` | `--tracking-tight` | tracking |  |
| `--spyne-type-emphasized-display-small-weight` | `700` | `--font-weight-bold` | font-weight |  |
| `--spyne-type-headline-large-size` | `1.875rem` | `--text-3xl` | text |  |
| `--spyne-type-headline-large-line-height` | `2.25rem` | `--text-3xl--line-height` | text | as a length: the published ratio, `calc(2.25 / 1.875)`, of the step's size |
| `--spyne-type-headline-large-tracking` | `-0.025em` | `--tracking-tight` | tracking |  |
| `--spyne-type-headline-large-weight` | `600` | `--font-weight-semibold` | font-weight |  |
| `--spyne-type-emphasized-headline-large-size` | `1.875rem` | `--text-3xl` | text |  |
| `--spyne-type-emphasized-headline-large-line-height` | `2.25rem` | `--text-3xl--line-height` | text | as a length: the published ratio, `calc(2.25 / 1.875)`, of the step's size |
| `--spyne-type-emphasized-headline-large-tracking` | `-0.025em` | `--tracking-tight` | tracking |  |
| `--spyne-type-emphasized-headline-large-weight` | `700` | `--font-weight-bold` | font-weight |  |
| `--spyne-type-headline-medium-size` | `1.5rem` | `--text-2xl` | text |  |
| `--spyne-type-headline-medium-line-height` | `2rem` | `--text-2xl--line-height` | text | as a length: the published ratio, `calc(2 / 1.5)`, of the step's size |
| `--spyne-type-headline-medium-tracking` | `-0.025em` | `--tracking-tight` | tracking |  |
| `--spyne-type-headline-medium-weight` | `600` | `--font-weight-semibold` | font-weight |  |
| `--spyne-type-emphasized-headline-medium-size` | `1.5rem` | `--text-2xl` | text |  |
| `--spyne-type-emphasized-headline-medium-line-height` | `2rem` | `--text-2xl--line-height` | text | as a length: the published ratio, `calc(2 / 1.5)`, of the step's size |
| `--spyne-type-emphasized-headline-medium-tracking` | `-0.025em` | `--tracking-tight` | tracking |  |
| `--spyne-type-emphasized-headline-medium-weight` | `700` | `--font-weight-bold` | font-weight |  |
| `--spyne-type-headline-small-size` | `1.25rem` | `--text-xl` | text |  |
| `--spyne-type-headline-small-line-height` | `1.75rem` | `--text-xl--line-height` | text | as a length: the published ratio, `calc(1.75 / 1.25)`, of the step's size |
| `--spyne-type-headline-small-tracking` | `0em` | `--tracking-normal` | tracking |  |
| `--spyne-type-headline-small-weight` | `600` | `--font-weight-semibold` | font-weight |  |
| `--spyne-type-emphasized-headline-small-size` | `1.25rem` | `--text-xl` | text |  |
| `--spyne-type-emphasized-headline-small-line-height` | `1.75rem` | `--text-xl--line-height` | text | as a length: the published ratio, `calc(1.75 / 1.25)`, of the step's size |
| `--spyne-type-emphasized-headline-small-tracking` | `0em` | `--tracking-normal` | tracking |  |
| `--spyne-type-emphasized-headline-small-weight` | `700` | `--font-weight-bold` | font-weight |  |
| `--spyne-type-title-large-size` | `1.125rem` | `--text-lg` | text |  |
| `--spyne-type-title-large-line-height` | `1.75rem` | `--text-lg--line-height` | text | as a length: the published ratio, `calc(1.75 / 1.125)`, of the step's size |
| `--spyne-type-title-large-tracking` | `0em` | `--tracking-normal` | tracking |  |
| `--spyne-type-title-large-weight` | `600` | `--font-weight-semibold` | font-weight |  |
| `--spyne-type-emphasized-title-large-size` | `1.125rem` | `--text-lg` | text |  |
| `--spyne-type-emphasized-title-large-line-height` | `1.75rem` | `--text-lg--line-height` | text | as a length: the published ratio, `calc(1.75 / 1.125)`, of the step's size |
| `--spyne-type-emphasized-title-large-tracking` | `0em` | `--tracking-normal` | tracking |  |
| `--spyne-type-emphasized-title-large-weight` | `700` | `--font-weight-bold` | font-weight |  |
| `--spyne-type-title-medium-size` | `1rem` | `--text-base` | text |  |
| `--spyne-type-title-medium-line-height` | `1.5rem` | `--text-base--line-height` | text | as a length: the published ratio, `calc(1.5 / 1)`, of the step's size |
| `--spyne-type-title-medium-tracking` | `0em` | `--tracking-normal` | tracking |  |
| `--spyne-type-title-medium-weight` | `600` | `--font-weight-semibold` | font-weight |  |
| `--spyne-type-emphasized-title-medium-size` | `1rem` | `--text-base` | text |  |
| `--spyne-type-emphasized-title-medium-line-height` | `1.5rem` | `--text-base--line-height` | text | as a length: the published ratio, `calc(1.5 / 1)`, of the step's size |
| `--spyne-type-emphasized-title-medium-tracking` | `0em` | `--tracking-normal` | tracking |  |
| `--spyne-type-emphasized-title-medium-weight` | `700` | `--font-weight-bold` | font-weight |  |
| `--spyne-type-title-small-size` | `0.875rem` | `--text-sm` | text |  |
| `--spyne-type-title-small-line-height` | `1.25rem` | `--text-sm--line-height` | text | as a length: the published ratio, `calc(1.25 / 0.875)`, of the step's size |
| `--spyne-type-title-small-tracking` | `0em` | `--tracking-normal` | tracking |  |
| `--spyne-type-title-small-weight` | `600` | `--font-weight-semibold` | font-weight |  |
| `--spyne-type-emphasized-title-small-size` | `0.875rem` | `--text-sm` | text |  |
| `--spyne-type-emphasized-title-small-line-height` | `1.25rem` | `--text-sm--line-height` | text | as a length: the published ratio, `calc(1.25 / 0.875)`, of the step's size |
| `--spyne-type-emphasized-title-small-tracking` | `0em` | `--tracking-normal` | tracking |  |
| `--spyne-type-emphasized-title-small-weight` | `700` | `--font-weight-bold` | font-weight |  |
| `--spyne-type-body-large-size` | `1rem` | `--text-base` | text |  |
| `--spyne-type-body-large-line-height` | `1.5rem` | `--text-base--line-height` | text | as a length: the published ratio, `calc(1.5 / 1)`, of the step's size |
| `--spyne-type-body-large-tracking` | `0em` | `--tracking-normal` | tracking |  |
| `--spyne-type-body-large-weight` | `400` | `--font-weight-normal` | font-weight |  |
| `--spyne-type-emphasized-body-large-size` | `1rem` | `--text-base` | text |  |
| `--spyne-type-emphasized-body-large-line-height` | `1.5rem` | `--text-base--line-height` | text | as a length: the published ratio, `calc(1.5 / 1)`, of the step's size |
| `--spyne-type-emphasized-body-large-tracking` | `0em` | `--tracking-normal` | tracking |  |
| `--spyne-type-emphasized-body-large-weight` | `600` | `--font-weight-semibold` | font-weight |  |
| `--spyne-type-body-medium-size` | `0.875rem` | `--text-sm` | text |  |
| `--spyne-type-body-medium-line-height` | `1.25rem` | `--text-sm--line-height` | text | as a length: the published ratio, `calc(1.25 / 0.875)`, of the step's size |
| `--spyne-type-body-medium-tracking` | `0em` | `--tracking-normal` | tracking |  |
| `--spyne-type-body-medium-weight` | `400` | `--font-weight-normal` | font-weight |  |
| `--spyne-type-emphasized-body-medium-size` | `0.875rem` | `--text-sm` | text |  |
| `--spyne-type-emphasized-body-medium-line-height` | `1.25rem` | `--text-sm--line-height` | text | as a length: the published ratio, `calc(1.25 / 0.875)`, of the step's size |
| `--spyne-type-emphasized-body-medium-tracking` | `0em` | `--tracking-normal` | tracking |  |
| `--spyne-type-emphasized-body-medium-weight` | `600` | `--font-weight-semibold` | font-weight |  |
| `--spyne-type-body-small-size` | `0.75rem` | `--text-xs` | text |  |
| `--spyne-type-body-small-line-height` | `1rem` | `--text-xs--line-height` | text | as a length: the published ratio, `calc(1 / 0.75)`, of the step's size |
| `--spyne-type-body-small-tracking` | `0em` | `--tracking-normal` | tracking |  |
| `--spyne-type-body-small-weight` | `400` | `--font-weight-normal` | font-weight |  |
| `--spyne-type-emphasized-body-small-size` | `0.75rem` | `--text-xs` | text |  |
| `--spyne-type-emphasized-body-small-line-height` | `1rem` | `--text-xs--line-height` | text | as a length: the published ratio, `calc(1 / 0.75)`, of the step's size |
| `--spyne-type-emphasized-body-small-tracking` | `0em` | `--tracking-normal` | tracking |  |
| `--spyne-type-emphasized-body-small-weight` | `600` | `--font-weight-semibold` | font-weight |  |
| `--spyne-type-label-large-size` | `0.875rem` | `--text-sm` | text |  |
| `--spyne-type-label-large-line-height` | `1.25rem` | `--text-sm--line-height` | text | as a length: the published ratio, `calc(1.25 / 0.875)`, of the step's size |
| `--spyne-type-label-large-tracking` | `0em` | `--tracking-normal` | tracking |  |
| `--spyne-type-label-large-weight` | `500` | `--font-weight-medium` | font-weight |  |
| `--spyne-type-emphasized-label-large-size` | `0.875rem` | `--text-sm` | text |  |
| `--spyne-type-emphasized-label-large-line-height` | `1.25rem` | `--text-sm--line-height` | text | as a length: the published ratio, `calc(1.25 / 0.875)`, of the step's size |
| `--spyne-type-emphasized-label-large-tracking` | `0em` | `--tracking-normal` | tracking |  |
| `--spyne-type-emphasized-label-large-weight` | `600` | `--font-weight-semibold` | font-weight |  |
| `--spyne-type-label-large-weight-prominent` | `600` | `--font-weight-semibold` | font-weight |  |
| `--spyne-type-label-medium-size` | `0.75rem` | `--text-xs` | text |  |
| `--spyne-type-label-medium-line-height` | `1rem` | `--text-xs--line-height` | text | as a length: the published ratio, `calc(1 / 0.75)`, of the step's size |
| `--spyne-type-label-medium-tracking` | `0em` | `--tracking-normal` | tracking |  |
| `--spyne-type-label-medium-weight` | `500` | `--font-weight-medium` | font-weight |  |
| `--spyne-type-emphasized-label-medium-size` | `0.75rem` | `--text-xs` | text |  |
| `--spyne-type-emphasized-label-medium-line-height` | `1rem` | `--text-xs--line-height` | text | as a length: the published ratio, `calc(1 / 0.75)`, of the step's size |
| `--spyne-type-emphasized-label-medium-tracking` | `0em` | `--tracking-normal` | tracking |  |
| `--spyne-type-emphasized-label-medium-weight` | `600` | `--font-weight-semibold` | font-weight |  |
| `--spyne-type-label-medium-weight-prominent` | `600` | `--font-weight-semibold` | font-weight |  |
| `--spyne-type-label-small-size` | `0.75rem` | `--text-xs` | text | the scale has no step under xs (0.75rem): the smallest label shares it |
| `--spyne-type-label-small-line-height` | `1rem` | `--text-xs--line-height` | text | as a length: the published ratio, `calc(1 / 0.75)`, of the step's size |
| `--spyne-type-label-small-tracking` | `0em` | `--tracking-normal` | tracking |  |
| `--spyne-type-label-small-weight` | `500` | `--font-weight-medium` | font-weight |  |
| `--spyne-type-emphasized-label-small-size` | `0.75rem` | `--text-xs` | text | the scale has no step under xs (0.75rem): the smallest label shares it |
| `--spyne-type-emphasized-label-small-line-height` | `1rem` | `--text-xs--line-height` | text | as a length: the published ratio, `calc(1 / 0.75)`, of the step's size |
| `--spyne-type-emphasized-label-small-tracking` | `0em` | `--tracking-normal` | tracking |  |
| `--spyne-type-emphasized-label-small-weight` | `600` | `--font-weight-semibold` | font-weight |  |

## Corners

| Template token | Value | In Tailwind’s theme | Scale | Gap |
| --- | --- | --- | --- | --- |
| `--spyne-radius-extra-small` | `0.125rem` | `--radius-xs` | radius |  |
| `--spyne-radius-small` | `0.25rem` | `--radius-sm` | radius |  |
| `--spyne-radius-medium` | `0.375rem` | `--radius-md` | radius |  |
| `--spyne-radius-large` | `0.5rem` | `--radius-lg` | radius |  |
| `--spyne-radius-large-increased` | `0.75rem` | `--radius-xl` | radius |  |
| `--spyne-radius-extra-large` | `1rem` | `--radius-2xl` | radius |  |
| `--spyne-radius-extra-large-increased` | `1.5rem` | `--radius-3xl` | radius |  |
| `--spyne-radius-extra-extra-large` | `2rem` | `--radius-4xl` | radius |  |

## Component tokens

A path is a component's token group in the theme's file, then the key. A color
here is a reference to a role, which has its value under "Color".

| Template token | Value | In Tailwind’s theme | Scale | Gap |
| --- | --- | --- | --- | --- |
| `button.base.container-shape-round` | `6px` | `--radius-md` | radius | in px, at 16px to the rem: the core does arithmetic on it |
| `button.base.container-shape-square` | `6px` | `--radius-md` | radius | in px, at 16px to the rem: the core does arithmetic on it |
| `button.base.pressed-container-shape` | `6px` | `--radius-md` | radius | in px, at 16px to the rem: the core does arithmetic on it |
| `button.base.selected-container-shape-round` | `6px` | `--radius-md` | radius | in px, at 16px to the rem: the core does arithmetic on it |
| `button.base.container-height` | `40px` | `--spacing × 10` | spacing | in px, at 16px to the rem: the core does arithmetic on it |
| `button.base.leading-space` | `16px` | `--spacing × 4` | spacing | in px, at 16px to the rem: the core does arithmetic on it |
| `button.base.trailing-space` | `16px` | `--spacing × 4` | spacing | in px, at 16px to the rem: the core does arithmetic on it |
| `button.sizes.xs.container-shape-round` | `6px` | `--radius-md` | radius | in px, at 16px to the rem: the core does arithmetic on it |
| `button.sizes.xs.container-shape-square` | `6px` | `--radius-md` | radius | in px, at 16px to the rem: the core does arithmetic on it |
| `button.sizes.xs.pressed-container-shape` | `6px` | `--radius-md` | radius | in px, at 16px to the rem: the core does arithmetic on it |
| `button.sizes.xs.selected-container-shape-round` | `6px` | `--radius-md` | radius | in px, at 16px to the rem: the core does arithmetic on it |
| `button.sizes.xs.container-height` | `32px` | `--spacing × 8` | spacing | in px, at 16px to the rem: the core does arithmetic on it |
| `button.sizes.xs.leading-space` | `12px` | `--spacing × 3` | spacing | in px, at 16px to the rem: the core does arithmetic on it |
| `button.sizes.xs.trailing-space` | `12px` | `--spacing × 3` | spacing | in px, at 16px to the rem: the core does arithmetic on it |
| `button.sizes.sm.container-shape-round` | `6px` | `--radius-md` | radius | in px, at 16px to the rem: the core does arithmetic on it |
| `button.sizes.sm.container-shape-square` | `6px` | `--radius-md` | radius | in px, at 16px to the rem: the core does arithmetic on it |
| `button.sizes.sm.pressed-container-shape` | `6px` | `--radius-md` | radius | in px, at 16px to the rem: the core does arithmetic on it |
| `button.sizes.sm.selected-container-shape-round` | `6px` | `--radius-md` | radius | in px, at 16px to the rem: the core does arithmetic on it |
| `button.sizes.sm.container-height` | `40px` | `--spacing × 10` | spacing | in px, at 16px to the rem: the core does arithmetic on it |
| `button.sizes.sm.leading-space` | `16px` | `--spacing × 4` | spacing | in px, at 16px to the rem: the core does arithmetic on it |
| `button.sizes.sm.trailing-space` | `16px` | `--spacing × 4` | spacing | in px, at 16px to the rem: the core does arithmetic on it |
| `button.sizes.md.container-shape-round` | `8px` | `--radius-lg` | radius | in px, at 16px to the rem: the core does arithmetic on it |
| `button.sizes.md.container-shape-square` | `8px` | `--radius-lg` | radius | in px, at 16px to the rem: the core does arithmetic on it |
| `button.sizes.md.pressed-container-shape` | `8px` | `--radius-lg` | radius | in px, at 16px to the rem: the core does arithmetic on it |
| `button.sizes.md.selected-container-shape-round` | `8px` | `--radius-lg` | radius | in px, at 16px to the rem: the core does arithmetic on it |
| `button.sizes.md.container-height` | `48px` | `--spacing × 12` | spacing | in px, at 16px to the rem: the core does arithmetic on it |
| `button.sizes.md.leading-space` | `20px` | `--spacing × 5` | spacing | in px, at 16px to the rem: the core does arithmetic on it |
| `button.sizes.md.trailing-space` | `20px` | `--spacing × 5` | spacing | in px, at 16px to the rem: the core does arithmetic on it |
| `button.sizes.lg.container-shape-round` | `8px` | `--radius-lg` | radius | in px, at 16px to the rem: the core does arithmetic on it |
| `button.sizes.lg.container-shape-square` | `8px` | `--radius-lg` | radius | in px, at 16px to the rem: the core does arithmetic on it |
| `button.sizes.lg.pressed-container-shape` | `8px` | `--radius-lg` | radius | in px, at 16px to the rem: the core does arithmetic on it |
| `button.sizes.lg.selected-container-shape-round` | `8px` | `--radius-lg` | radius | in px, at 16px to the rem: the core does arithmetic on it |
| `button.sizes.lg.container-height` | `56px` | `--spacing × 14` | spacing | in px, at 16px to the rem: the core does arithmetic on it |
| `button.sizes.lg.leading-space` | `24px` | `--spacing × 6` | spacing | in px, at 16px to the rem: the core does arithmetic on it |
| `button.sizes.lg.trailing-space` | `24px` | `--spacing × 6` | spacing | in px, at 16px to the rem: the core does arithmetic on it |
| `button.sizes.xl.container-shape-round` | `12px` | `--radius-xl` | radius | in px, at 16px to the rem: the core does arithmetic on it |
| `button.sizes.xl.container-shape-square` | `12px` | `--radius-xl` | radius | in px, at 16px to the rem: the core does arithmetic on it |
| `button.sizes.xl.pressed-container-shape` | `12px` | `--radius-xl` | radius | in px, at 16px to the rem: the core does arithmetic on it |
| `button.sizes.xl.selected-container-shape-round` | `12px` | `--radius-xl` | radius | in px, at 16px to the rem: the core does arithmetic on it |
| `button.sizes.xl.container-height` | `64px` | `--spacing × 16` | spacing | in px, at 16px to the rem: the core does arithmetic on it |
| `button.sizes.xl.leading-space` | `32px` | `--spacing × 8` | spacing | in px, at 16px to the rem: the core does arithmetic on it |
| `button.sizes.xl.trailing-space` | `32px` | `--spacing × 8` | spacing | in px, at 16px to the rem: the core does arithmetic on it |
| `button.tonal.container-color` | `var(--spyne-color-accent-2-container)` |  | the role accent-2-container |  |
| `button.tonal.focused-icon-color` | `var(--spyne-color-on-accent-2-container)` |  | the role on-accent-2-container |  |
| `button.tonal.focused-label-text-color` | `var(--spyne-color-on-accent-2-container)` |  | the role on-accent-2-container |  |
| `button.tonal.focused-state-layer-color` | `var(--spyne-color-on-accent-2-container)` |  | the role on-accent-2-container |  |
| `button.tonal.hovered-icon-color` | `var(--spyne-color-on-accent-2-container)` |  | the role on-accent-2-container |  |
| `button.tonal.hovered-label-text-color` | `var(--spyne-color-on-accent-2-container)` |  | the role on-accent-2-container |  |
| `button.tonal.hovered-state-layer-color` | `var(--spyne-color-on-accent-2-container)` |  | the role on-accent-2-container |  |
| `button.tonal.icon-color` | `var(--spyne-color-on-accent-2-container)` |  | the role on-accent-2-container |  |
| `button.tonal.label-text-color` | `var(--spyne-color-on-accent-2-container)` |  | the role on-accent-2-container |  |
| `button.tonal.pressed-icon-color` | `var(--spyne-color-on-accent-2-container)` |  | the role on-accent-2-container |  |
| `button.tonal.pressed-label-text-color` | `var(--spyne-color-on-accent-2-container)` |  | the role on-accent-2-container |  |
| `button.tonal.pressed-state-layer-color` | `var(--spyne-color-on-accent-2-container)` |  | the role on-accent-2-container |  |
| `button.tonal.unselected-focused-icon-color` | `var(--spyne-color-on-accent-2-container)` |  | the role on-accent-2-container |  |
| `button.tonal.unselected-focused-label-text-color` | `var(--spyne-color-on-accent-2-container)` |  | the role on-accent-2-container |  |
| `button.tonal.unselected-focused-state-layer-color` | `var(--spyne-color-on-accent-2-container)` |  | the role on-accent-2-container |  |
| `button.tonal.unselected-hovered-icon-color` | `var(--spyne-color-on-accent-2-container)` |  | the role on-accent-2-container |  |
| `button.tonal.unselected-hovered-label-text-color` | `var(--spyne-color-on-accent-2-container)` |  | the role on-accent-2-container |  |
| `button.tonal.unselected-hovered-state-layer-color` | `var(--spyne-color-on-accent-2-container)` |  | the role on-accent-2-container |  |
| `button.tonal.unselected-icon-color` | `var(--spyne-color-on-accent-2-container)` |  | the role on-accent-2-container |  |
| `button.tonal.unselected-label-text-color` | `var(--spyne-color-on-accent-2-container)` |  | the role on-accent-2-container |  |
| `button.tonal.unselected-pressed-icon-color` | `var(--spyne-color-on-accent-2-container)` |  | the role on-accent-2-container |  |
| `button.tonal.unselected-pressed-label-text-color` | `var(--spyne-color-on-accent-2-container)` |  | the role on-accent-2-container |  |
| `button.tonal.unselected-pressed-state-layer-color` | `var(--spyne-color-on-accent-2-container)` |  | the role on-accent-2-container |  |
| `button.elevated.container-color` | `var(--gust-raised)` |  | the theme's own color, raised (styles/_layers.scss) |  |
| `button.elevated.label-text-color` | `var(--spyne-color-text)` |  | the role text |  |
| `button.outlined.outline-color` | `var(--spyne-color-border-strong)` |  | the role border-strong |  |
| `button.outlined.label-text-color` | `var(--spyne-color-text)` |  | the role text |  |
| `icon-button.container-shape-round` | `6px` | `--radius-md` | radius | in px, at 16px to the rem: the core does arithmetic on it |
| `icon-button.container-shape-square` | `6px` | `--radius-md` | radius | in px, at 16px to the rem: the core does arithmetic on it |
| `icon-button.pressed-container-shape` | `6px` | `--radius-md` | radius | in px, at 16px to the rem: the core does arithmetic on it |
| `icon-button.selected-container-shape-round` | `6px` | `--radius-md` | radius | in px, at 16px to the rem: the core does arithmetic on it |
| `icon-button-styles.tonal.container-color` | `var(--spyne-color-accent-2-container)` |  | the role accent-2-container |  |
| `icon-button-styles.tonal.focused-icon-color` | `var(--spyne-color-on-accent-2-container)` |  | the role on-accent-2-container |  |
| `icon-button-styles.tonal.focused-state-layer-color` | `var(--spyne-color-on-accent-2-container)` |  | the role on-accent-2-container |  |
| `icon-button-styles.tonal.hovered-icon-color` | `var(--spyne-color-on-accent-2-container)` |  | the role on-accent-2-container |  |
| `icon-button-styles.tonal.hovered-state-layer-color` | `var(--spyne-color-on-accent-2-container)` |  | the role on-accent-2-container |  |
| `icon-button-styles.tonal.icon-color` | `var(--spyne-color-on-accent-2-container)` |  | the role on-accent-2-container |  |
| `icon-button-styles.tonal.pressed-icon-color` | `var(--spyne-color-on-accent-2-container)` |  | the role on-accent-2-container |  |
| `icon-button-styles.tonal.pressed-state-layer-color` | `var(--spyne-color-on-accent-2-container)` |  | the role on-accent-2-container |  |
| `icon-button-styles.tonal.unselected-container-color` | `var(--spyne-color-accent-2-container)` |  | the role accent-2-container |  |
| `icon-button-styles.tonal.unselected-focused-icon-color` | `var(--spyne-color-on-accent-2-container)` |  | the role on-accent-2-container |  |
| `icon-button-styles.tonal.unselected-focused-state-layer-color` | `var(--spyne-color-on-accent-2-container)` |  | the role on-accent-2-container |  |
| `icon-button-styles.tonal.unselected-hovered-icon-color` | `var(--spyne-color-on-accent-2-container)` |  | the role on-accent-2-container |  |
| `icon-button-styles.tonal.unselected-hovered-state-layer-color` | `var(--spyne-color-on-accent-2-container)` |  | the role on-accent-2-container |  |
| `icon-button-styles.tonal.unselected-icon-color` | `var(--spyne-color-on-accent-2-container)` |  | the role on-accent-2-container |  |
| `icon-button-styles.tonal.unselected-pressed-icon-color` | `var(--spyne-color-on-accent-2-container)` |  | the role on-accent-2-container |  |
| `icon-button-styles.tonal.unselected-pressed-state-layer-color` | `var(--spyne-color-on-accent-2-container)` |  | the role on-accent-2-container |  |
| `button-group-connected.container-shape` | `6px` | `--radius-md` | radius | in px, at 16px to the rem: the core does arithmetic on it |
| `elevated-card.container-shape` | `8px` | `--radius-lg` | radius | in px, at 16px to the rem: the core does arithmetic on it |
| `elevated-card.container-color` | `var(--gust-raised)` |  | the theme's own color, raised (styles/_layers.scss) |  |
| `outlined-card.container-shape` | `8px` | `--radius-lg` | radius | in px, at 16px to the rem: the core does arithmetic on it |
| `outlined-card.container-color` | `var(--gust-raised)` |  | the theme's own color, raised (styles/_layers.scss) |  |
| `outlined-card.outline-width` | `1px` |  | none | a line 1px wide: Tailwind has no scale of line widths |
| `outlined-text-field.container-shape` | `6px` | `--radius-md` | radius | in px, at 16px to the rem: the core does arithmetic on it |
| `outlined-text-field.outline-sides` | `all` |  | none | a way of drawing |
| `filled-text-field.container-shape` | `6px 6px 0px 0px` | `--radius-md` | radius | in px, at 16px to the rem: the core does arithmetic on it |
| `outlined-select.text-field-container-shape` | `6px` | `--radius-md` | radius | in px, at 16px to the rem: the core does arithmetic on it |
| `outlined-select.menu-container-shape` | `6px` | `--radius-md` | radius | in px, at 16px to the rem: the core does arithmetic on it |
| `checkbox.container-shape` | `4px` | `--radius-sm` | radius | in px, at 16px to the rem: the core does arithmetic on it |
| `assist-chip.container-shape` | `6px` | `--radius-md` | radius | in px, at 16px to the rem: the core does arithmetic on it |
| `filter-chip.container-shape` | `6px` | `--radius-md` | radius | in px, at 16px to the rem: the core does arithmetic on it |
| `dialog.container-shape` | `12px` | `--radius-xl` | radius | in px, at 16px to the rem: the core does arithmetic on it |
| `dialog.container-color` | `var(--gust-raised)` |  | the theme's own color, raised (styles/_layers.scss) |  |
| `menu.container-shape` | `6px` | `--radius-md` | radius | in px, at 16px to the rem: the core does arithmetic on it |
| `menu.container-color` | `var(--gust-raised)` |  | the theme's own color, raised (styles/_layers.scss) |  |
| `sheet-bottom.docked-container-shape` | `16px 16px 0px 0px` | `--radius-2xl` | radius | in px, at 16px to the rem: the core does arithmetic on it |
| `snackbar.container-shape` | `8px` | `--radius-lg` | radius | in px, at 16px to the rem: the core does arithmetic on it |
| `plain-tooltip.container-shape` | `6px` | `--radius-md` | radius | in px, at 16px to the rem: the core does arithmetic on it |
| `data-table.container-shape` | `8px` | `--radius-lg` | radius | in px, at 16px to the rem: the core does arithmetic on it |
| `list.container-shape` | `8px` | `--radius-lg` | radius | in px, at 16px to the rem: the core does arithmetic on it |
| `carousel-item.container-shape` | `12px` | `--radius-xl` | radius | in px, at 16px to the rem: the core does arithmetic on it |
| `date-picker.container-shape` | `8px` | `--radius-lg` | radius | in px, at 16px to the rem: the core does arithmetic on it |
| `date-picker.container-color` | `var(--gust-raised)` |  | the theme's own color, raised (styles/_layers.scss) |  |
| `date-picker.date-container-shape` | `6px` | `--radius-md` | radius | in px, at 16px to the rem: the core does arithmetic on it |
| `date-picker.date-state-layer-shape` | `6px` | `--radius-md` | radius | in px, at 16px to the rem: the core does arithmetic on it |
| `date-picker.menu-button-container-shape` | `6px` | `--radius-md` | radius | in px, at 16px to the rem: the core does arithmetic on it |
| `search-bar.container-shape` | `8px` | `--radius-lg` | radius | in px, at 16px to the rem: the core does arithmetic on it |
| `search-view.contained-docked-bar-shape` | `8px` | `--radius-lg` | radius | in px, at 16px to the rem: the core does arithmetic on it |
| `search-view.contained-docked-results-shape` | `8px` | `--radius-lg` | radius | in px, at 16px to the rem: the core does arithmetic on it |
| `search-view.docked-container-shape` | `12px` | `--radius-xl` | radius | in px, at 16px to the rem: the core does arithmetic on it |
| `app-bar.container-color` | `var(--spyne-color-surface)` |  | the role surface |  |
| `app-bar.on-scroll-container-color` | `var(--spyne-color-surface)` |  | the role surface |  |
| `app-bar.title-color` | `var(--spyne-color-text)` |  | the role text |  |
| `app-bar.leading-icon-color` | `var(--spyne-color-text-muted)` |  | the role text-muted |  |
| `app-bar.trailing-icon-color` | `var(--spyne-color-text-muted)` |  | the role text-muted |  |
| `app-bar.container-height` | `64px` | `--spacing × 16` | spacing | in px, at 16px to the rem: the core does arithmetic on it |
| `app-bar.search-container-shape` | `8px` | `--radius-lg` | radius | in px, at 16px to the rem: the core does arithmetic on it |
| `navigation-drawer.active-indicator-shape` | `6px` | `--radius-md` | radius | in px, at 16px to the rem: the core does arithmetic on it |

## In the theme's own styles

What values cannot say is drawn in `styles/`, and every scale value read there
is read from `styles/_scales.scss` by name.

| File | Scale | Key | Value |
| --- | --- | --- | --- |
| `styles/_button.scss` | font-weight | `semibold` | `600` |
| `styles/_button.scss` | shadow | `xs` | `0 1px 2px 0 rgb(0 0 0 / 0.05)` |
| `styles/_button.scss` | shadow | `sm` | `0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)` |
| `styles/_card.scss` | shadow | `sm` | `0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)` |
| `styles/_card.scss` | shadow | `md` | `0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)` |
| `styles/_code.scss` | font | `mono` | `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace` |
| `styles/_date-picker.scss` | shadow | `lg` | `0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)` |
| `styles/_dialog.scss` | shadow | `xl` | `0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)` |
| `styles/_layers.scss` | color | `white` | `#fff` |
| `styles/_layers.scss` | color | `slate-800` | `oklch(27.9% 0.041 260.031)` |
| `styles/_menu.scss` | shadow | `lg` | `0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)` |
| `styles/_snackbar.scss` | shadow | `lg` | `0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)` |
