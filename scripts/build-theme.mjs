// Writes the values the styles read from a theme file.
//
//   node scripts/build-theme.mjs            the default theme
//   node scripts/build-theme.mjs <name>     themes/<name>.theme.json
//
// A theme file holds a theme's values: the system's (color roles for light and
// dark, typefaces, type styles, corners, motion, state, elevation) and each
// component's tokens. This script writes them out as Sass maps, in
// src/scss/00-spynejs-design-system/tokens/_theme-values.scss, which is the one
// place the styles take a value from. One theme is built at a time: a site's
// stylesheet carries one theme, in its light and dark schemes.
//
// Every value in a theme file is text that Sass reads as it stands: "40px",
// "#6750a4", "var(--spyne-color-accent)".
//
// A theme file may be a whole theme, as Material's is, or say only where it
// differs from another:
//   "extends"     the name of the theme it starts from;
//   "minimum"     a few values a theme may give (surface, text, accent,
//                 danger, font-brand, font-plain, radius, size-control), from
//                 which color roles and corners are worked out. Each is
//                 optional, and one left out is the theme's it starts from
//                 ("The minimum theme", below);
//   "system", "components"
//                 values written out, which stand over both.
//
// A theme may also have styles of its own, in themes/<name>/styles/_index.scss:
// one mixin, `styles`, with rules for the same classes the core's styles draw
// (spyne-btn, spyne-contact-us__field). They are loaded after the core's, so
// they stand over them. A theme with none takes those of the theme it starts
// from, if that has any. This script writes which, in tokens/_theme-styles.scss.
//
// And a theme names its packs: "packs", a list of the folders of src/packs that
// it has beyond the base (the Material pack's FAB and navigation bar, a set of
// icons). A theme that says nothing has the packs of the theme it starts from;
// one that has none says []. This script writes the two files that load them:
// src/packs/index.js and tokens/_theme-packs.scss.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as prettier from 'prettier';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
// The default theme: the one built when none is named, and the one a theme
// starts from when it names no other.
const DEFAULT = 'carbon';
const named = process.argv.slice(2).find((arg) => !arg.startsWith('--'));
const name = named || DEFAULT;
const target = 'src/scss/00-spynejs-design-system/tokens/_theme-values.scss';
const stylesTarget =
  'src/scss/00-spynejs-design-system/tokens/_theme-styles.scss';
const stylesOf = (theme) => `themes/${theme}/styles/_index.scss`;
const packsTarget = 'src/packs/index.js';
const packStylesTarget =
  'src/scss/00-spynejs-design-system/tokens/_theme-packs.scss';

const fileOf = (theme) => `themes/${theme}.theme.json`;
// The component tokens that are the Material pack's and not a theme's.
const PACK_TOKENS = ['extended-fab', 'navigation-bar', 'navigation-rail-item'];
const read = (theme) =>
  JSON.parse(readFileSync(resolve(root, fileOf(theme)), 'utf8'));

// ---- Colors, as three numbers from 0 to 255 ----

function rgb(hex) {
  const text = hex.replace('#', '');
  const full =
    text.length === 3
      ? text
          .split('')
          .map((c) => c + c)
          .join('')
      : text;
  return [0, 2, 4].map((at) => parseInt(full.slice(at, at + 2), 16));
}

const hex = (color) =>
  `#${color.map((part) => Math.round(part).toString(16).padStart(2, '0')).join('')}`;

// `share` of the second color in the first, in sRGB, as color-mix() counts it.
const mix = (from, to, share) =>
  hex(rgb(from).map((part, at) => part + (rgb(to)[at] - part) * share));

function luminance(color) {
  const [r, g, b] = rgb(color).map((part) => {
    const unit = part / 255;
    return unit <= 0.03928 ? unit / 12.92 : ((unit + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

// The contrast of two colors, as WCAG 2 counts it: from 1 to 21.
function contrast(one, other) {
  const [light, dark] = [luminance(one), luminance(other)].sort(
    (a, b) => b - a,
  );
  return (light + 0.05) / (dark + 0.05);
}

// ---- The minimum theme ----
//
// Every color role, from a scheme's four colors. Each line is one role's rule.
// A neutral is the surface with a share of the text in it, so one rule serves
// light and dark: in a dark scheme the text is the lighter of the two. The
// content color on an accent is whichever of the text and the inverse text
// shows better on it.
function colorRoles({ surface, text, accent, danger }) {
  const tint = (share) => mix(surface, text, share);
  const textInverse = tint(0.04);
  const on = (color) =>
    contrast(text, color) >= contrast(textInverse, color) ? text : textInverse;
  const set = (key, color, share, quiet) => {
    const main = quiet ? mix(color, tint(0.7), 0.65) : color;
    const container = mix(surface, color, share);
    return {
      [key]: main,
      [`on-${key}`]: on(main),
      [`${key}-container`]: container,
      [`on-${key}-container`]: mix(color, text, quiet ? 0.75 : 0.6),
    };
  };

  return {
    surface,
    'surface-1': surface,
    'surface-2': tint(0.03),
    'surface-3': tint(0.05),
    'surface-4': tint(0.08),
    'surface-5': tint(0.11),
    'surface-inverse': mix(text, surface, 0.08),
    scrim: '#000000',
    shadow: '#000000',
    text,
    'text-muted': tint(0.74),
    'text-inverse': textInverse,
    border: tint(0.2),
    'border-strong': tint(0.55),
    ...set('accent', accent, 0.18),
    // The accent as words or a line: the accent itself, where a theme gives no
    // other.
    'accent-text': accent,
    // The second and third accents are the first, quieter: a theme that wants
    // another hue writes it out.
    ...set('accent-2', accent, 0.12, true),
    ...set('accent-3', accent, 0.12, true),
    ...set('danger', danger, 0.15),
  };
}

// A dark scheme from a light one, for a theme that gives none: the surface and
// the text change places, and an accent takes a share of white, to show on it.
function darkOf({ surface, text, accent, danger }) {
  return {
    surface: text,
    text: mix(surface, text, 0.04),
    accent: mix(accent, '#ffffff', 0.4),
    danger: mix(danger, '#ffffff', 0.35),
  };
}

// A theme that is worked out names no design system. The theme it starts from
// may: Material's has color roles outside the list, under Google's names, and a
// few of its component tokens read three of them. Each of those tokens is given
// the role of the list that does the same job:
//   surface-tint     the accent;
//   inverse-primary  an accent that shows on the inverse surface (a snackbar's
//                    action): the accent's container, which is light where
//                    that surface is dark and dark where it is light;
//   surface-variant  a divider's line, or the surface of a row that is chosen.
// A role with no entry here stops the build, so that a new one is looked at.
const OUTSIDE = /^var\(--md-sys-color-([a-z0-9-]+)\)$/;

function roleFor(role, key) {
  if (role === 'surface-tint') {
    return 'accent';
  }
  if (role === 'inverse-primary') {
    return 'accent-container';
  }
  if (role === 'surface-variant') {
    return /divider/.test(key) ? 'border' : 'surface-5';
  }
  throw new Error(`No role of the list stands for ${role} (${key}).`);
}

function redirect(tokens) {
  Object.entries(tokens).forEach(([key, value]) => {
    if (typeof value !== 'string') {
      redirect(value);
      return;
    }
    const outside = OUTSIDE.exec(value);
    if (outside) {
      tokens[key] = `var(--spyne-color-${roleFor(outside[1], key)})`;
    }
  });
}

// The roles each of the four colors decides. A neutral is worked out of the
// surface and the text together, so either one decides them all. A role in none
// of these (a success, a warning) is never worked out: it is the theme's it
// starts from, or one the theme writes.
const NEUTRAL = /^(surface|text|border)(-|$)/;
const DECIDES = {
  surface: (role) => NEUTRAL.test(role),
  text: (role) => NEUTRAL.test(role),
  accent: (role) => /^(on-)?accent(-|$)/.test(role),
  danger: (role) => /^(on-)?danger(-|$)/.test(role),
};
const COLORS = Object.keys(DECIDES);

// A scheme's four colors: each the one a theme gives, or else the role of the
// theme it starts from.
function fourOf(given, roles, where) {
  return Object.fromEntries(
    COLORS.map((key) => {
      const value = given[key] ?? roles[`spyne-color-${key}`];
      if (!/^#[0-9a-f]{3}([0-9a-f]{3})?$/i.test(value || '')) {
        throw new Error(
          `${where}: no ${key} to work the colors out of (${value || 'none'})`,
        );
      }
      return [key, value];
    }),
  );
}

// A scheme's colors, over those of the theme it starts from: the roles that the
// colors a theme gives decide, each worked out anew, and every other role left
// as it was. `given` is the colors a theme gives for this scheme; `four` is all
// four, to work a role out of.
function colorMap(roles, four, given) {
  const worked = colorRoles(four);
  const map = { ...roles };
  Object.entries(worked).forEach(([role, value]) => {
    if (COLORS.some((key) => key in given && DECIDES[key](role))) {
      map[`spyne-color-${role}`] = value;
    }
  });
  return map;
}

// A role outside the list, under a design system's own name.
const outsideRole = (key) => !key.startsWith('spyne-color-');

// One length, or several with spaces between, each made `factor` times as long.
// A corner that is a whole side round (9999px, 50%) is a pill at any radius and
// is left; so is anything that is not a length in px.
function scaled(value, factor) {
  return value
    .split(' ')
    .map((part) => {
      const px = /^(\d+(?:\.\d+)?)px$/.exec(part);
      if (!px || Number(px[1]) >= 1000) {
        return part;
      }
      return `${Math.round(Number(px[1]) * factor * 100) / 100}px`;
    })
    .join(' ');
}

// Every corner of a theme, from the radius it gives.
//
// A radius is one length, and a theme has many corners: a small one for a
// tooltip, a large one for a sheet, a full one for a chip. What ties them is a
// set of proportions, and those are Material's scale, where the medium corner is
// 12px. Each corner is Material's corner for the same token, made as much
// larger or smaller as the theme's radius is than 12px. They are not worked out
// of the theme it starts from, whose corners may all be none.
const CORNER_SCALE = 'material';
const CORNER_MEDIUM = 12;

function cornerProportions() {
  const file = read(CORNER_SCALE);
  const packs = (file.packs || [])
    .map((pack) => resolve(root, `src/packs/${pack}/tokens.json`))
    .filter((tokens) => existsSync(tokens))
    .map((tokens) => JSON.parse(readFileSync(tokens, 'utf8')).components);
  return {
    static: file.system.static,
    components: Object.assign({}, file.components, ...packs),
  };
}

function scaleCorners(tokens, proportions, factor) {
  Object.entries(tokens).forEach(([key, value]) => {
    const from = proportions ? proportions[key] : undefined;
    if (typeof value !== 'string') {
      scaleCorners(value, typeof from === 'object' ? from : undefined, factor);
    } else if (/shape|corner/.test(key) && typeof from === 'string') {
      tokens[key] = scaled(from, factor);
    }
  });
}

// A font's value may be a list of families, with commas; in a map that needs
// brackets.
const family = (value) =>
  value.includes(',') && !value.startsWith('(') ? `(${value})` : value;

// A theme's few values, over the theme it starts from. Each is its own to give
// or to leave out, and one left out is the theme's it starts from.
//
// The colors. A color a theme gives decides the roles worked out of it
// (`DECIDES`), in light and in dark; where a theme gives no dark value for it,
// the dark one is worked out of the light (`darkOf`). A theme that gives all
// four names no design system: a role outside the list is dropped, and so are
// the other names for its properties.
//
// The radius is the theme's medium corner (`cornerProportions`, above). A theme
// that gives none keeps every corner of the theme it starts from.
function applyMinimum(theme, minimum, where) {
  const { system, components } = theme;
  const givenDark = minimum.dark || {};
  const given = Object.fromEntries(
    COLORS.filter((key) => key in minimum).map((key) => [key, minimum[key]]),
  );
  const any = COLORS.some((key) => key in given || key in givenDark);

  if (any) {
    const before = {
      light: system['color-light'] || {},
      dark: system['color-dark'] || {},
    };
    const light = fourOf(given, before.light, where);
    const worked = darkOf(light);
    // In dark, a color is the one given for dark; or the one worked out of the
    // light, where the theme gives the light one or its fellow neutral; or the
    // one of the theme it starts from.
    const fromLight = Object.fromEntries(
      COLORS.filter((key) =>
        COLORS.some(
          (other) =>
            other in given && DECIDES[other](key) && DECIDES[key](other),
        ),
      ).map((key) => [key, worked[key]]),
    );
    const darkGiven = { ...fromLight, ...givenDark };
    const dark = fourOf(darkGiven, before.dark, `${where} (dark)`);

    system['color-light'] = colorMap(before.light, light, given);
    system['color-dark'] = colorMap(before.dark, dark, darkGiven);

    if (COLORS.every((key) => key in given)) {
      ['color-light', 'color-dark'].forEach((scheme) => {
        Object.keys(system[scheme])
          .filter(outsideRole)
          .forEach((key) => delete system[scheme][key]);
      });
      system.alias = {};
      redirect(components);
    }
    // The line round what has focus follows an accent a theme gives, in place
    // of one the theme it starts from wrote for a scheme.
    if ('accent' in given || 'accent' in givenDark) {
      delete system['color-light']['spyne-color-focus-ring'];
      delete system['color-dark']['spyne-color-focus-ring'];
      system['color-derived'] = {
        ...system['color-derived'],
        'spyne-color-focus-ring': 'var(--spyne-color-accent)',
      };
    }
  }

  ['font-brand', 'font-plain']
    .filter((key) => key in minimum)
    .forEach((key) => {
      system.static[`spyne-${key}`] = family(minimum[key]);
    });

  if ('radius' in minimum) {
    const proportions = cornerProportions();
    const factor = parseFloat(minimum.radius) / CORNER_MEDIUM;
    Object.keys(system.static)
      .filter((key) => key.startsWith('spyne-radius-'))
      .forEach((key) => {
        system.static[key] = scaled(proportions.static[key], factor);
      });
    scaleCorners(components, proportions.components, factor);
  }
}

function merge(into, from) {
  Object.entries(from || {}).forEach(([key, value]) => {
    if (typeof value === 'string') {
      into[key] = value;
    } else {
      into[key] = merge(typeof into[key] === 'object' ? into[key] : {}, value);
    }
  });
  return into;
}

// The values a theme may give in `minimum`. Each is optional.
const FEW = [
  'surface',
  'text',
  'accent',
  'danger',
  'font-brand',
  'font-plain',
  'radius',
  'size-control',
];

// A theme, with everything it starts from. A theme starts from the one it names
// (`extends`), or from the default; one that is whole says `standalone` and
// starts from nothing.
//
// `own` is what the theme says of its own, over what it starts from: the
// component token groups it writes. It is how a component is told to be the
// theme's own or the default's (the status file, below). A standalone theme
// writes every group, so every component is its own.
function resolved(themeName) {
  const file = read(themeName);
  const parent = file.standalone ? null : file.extends || DEFAULT;

  if (parent === themeName) {
    throw new Error(
      `${fileOf(themeName)}: the default theme must be standalone`,
    );
  }

  const theme = parent
    ? resolved(parent)
    : { system: {}, components: {}, own: new Set(), disabled: {} };

  if (file.minimum) {
    const unknown = [
      ...Object.keys(file.minimum).filter(
        (key) => key !== 'dark' && !FEW.includes(key),
      ),
      ...Object.keys(file.minimum.dark || {})
        .filter((key) => !COLORS.includes(key))
        .map((key) => `dark.${key}`),
    ];
    if (unknown.length) {
      throw new Error(
        `${fileOf(themeName)}: minimum has no ${unknown.join(', ')}`,
      );
    }
    applyMinimum(theme, file.minimum, fileOf(themeName));
  }

  merge(theme.system, file.system);
  merge(theme.components, file.components);

  // What is its own: for a standalone theme, everything; for one that starts
  // from the default, what it and the themes between write. The default's own
  // is not handed down: a theme that starts from it has said nothing yet.
  const own = file.standalone
    ? new Set(Object.keys(file.components || {}))
    : new Set([
        ...(parent === DEFAULT ? [] : theme.own),
        ...Object.keys(file.components || {}),
      ]);
  const ownStyles = existsSync(resolve(root, stylesOf(themeName)));

  return {
    ...theme,
    name: file.name,
    label: file.label,
    version: file.version,
    source: file.source,
    stage: file.stage,
    scope: file.scope,
    about: file.about,
    origin: file.origin,
    from: parent,
    minimum: file.minimum || null,
    standalone: file.standalone === true,
    own,
    styleFolders: [
      ...(parent && parent !== DEFAULT ? theme.styleFolders || [] : []),
      ...(ownStyles ? [themeName] : []),
    ],
    disabled: { ...theme.disabled, ...(file.disabled || {}) },
    packs: file.packs ?? theme.packs ?? [],
    styles: ownStyles ? themeName : theme.styles,
  };
}

function write(value, depth) {
  if (typeof value === 'string') {
    return value;
  }
  const pad = '  '.repeat(depth);
  const entries = Object.entries(value).map(
    ([key, inner]) => `${pad}'${key}': ${write(inner, depth + 1)},\n`,
  );
  return entries.length
    ? `(\n${entries.join('')}${'  '.repeat(depth - 1)})`
    : '()';
}

const theme = resolved(name);

// A pack's own component tokens, under the theme's: a theme that names a pack
// has the pack's values for it, and may write its own over them. In a theme
// that names no design system, a pack's references to a role outside the list
// are given a role of the list, as the theme's own are.
theme.packs.forEach((pack) => {
  const tokens = resolve(root, `src/packs/${pack}/tokens.json`);
  if (existsSync(tokens)) {
    const defaults = JSON.parse(readFileSync(tokens, 'utf8')).components;
    theme.components = merge(defaults, theme.components);
  }
});
if (Object.keys(theme.system.alias || {}).length === 0) {
  redirect(theme.components);
}

// `--standalone` writes the theme's file out whole: every value it has, its own
// and those of the theme it starts from, with nothing left to work out. It is
// how a theme that began as a few values becomes one that others start from.
// A pack's own tokens are left out: they are the pack's (src/packs/<pack>/tokens.json).
if (process.argv.includes('--standalone')) {
  const { system, components } = theme;
  PACK_TOKENS.forEach((key) => delete components[key]);
  const whole = {
    name: theme.name,
    label: theme.label,
    version: theme.version,
    standalone: true,
    packs: theme.packs,
    source: theme.source,
    system,
    components,
  };
  writeFileSync(
    resolve(root, fileOf(name)),
    `${JSON.stringify(whole, null, 2)}\n`,
  );
  console.log(`${fileOf(name)}: written out whole`);
  process.exit(0);
}

const lines = [
  `// Generated from ${fileOf(name)} by scripts/build-theme.mjs. Do not edit: change the`,
  '// theme file and run `npm run theme`.',
  '//',
  `// Theme: ${theme.label} (${theme.name}), version ${theme.version}.`,
  ...(theme.from ? [`// It starts from the ${theme.from} theme.`] : []),
  ...(theme.source ? [`// Values: ${theme.source}.`] : []),
  '',
];

Object.entries(theme.system).forEach(([key, value]) => {
  lines.push(`$sys-${key}: ${write(value, 1)};`, '');
});
Object.entries(theme.components).forEach(([key, value]) => {
  lines.push(`$${key}: ${write(value, 1)};`, '');
});

// Written as `npm run format` would leave it, so that formatting never changes it.
const text = await prettier.format(lines.join('\n'), {
  parser: 'scss',
  singleQuote: true,
});

writeFileSync(resolve(root, target), text);
console.log(`${target}: the ${theme.name} theme, from ${fileOf(name)}`);

// The theme's own styles, or none.
const stylesText = [
  `// Generated from ${fileOf(name)} by scripts/build-theme.mjs. Do not edit: change the`,
  '// theme and run `npm run theme`.',
  '//',
  ...(theme.styles
    ? [
        `// The ${theme.styles} theme's own styles, which stand over the core's.`,
        `@forward '../../../../themes/${theme.styles}/styles';`,
      ]
    : [
        '// This theme has no styles of its own: the core draws every component.',
        '@mixin styles {',
        '}',
      ]),
  '',
].join('\n');

writeFileSync(resolve(root, stylesTarget), stylesText);
console.log(
  `${stylesTarget}: ${theme.styles ? `the ${theme.styles} theme's styles` : 'no styles of its own'}`,
);

// The theme's packs. A pack is a folder of src/packs: its index.js exports the
// pack under the folder's name in camel case with `Pack` after it
// (material-symbols: materialSymbolsPack), and its styles, where it has any, are
// styles/_index.scss with one mixin, `slot`.
const exportOf = (pack) =>
  `${pack.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase())}Pack`;

theme.packs.forEach((pack) => {
  if (!existsSync(resolve(root, `src/packs/${pack}/index.js`))) {
    throw new Error(`${fileOf(name)}: no pack named ${pack} in src/packs`);
  }
});

const packsText = await prettier.format(
  [
    `// Generated from ${fileOf(name)} by scripts/build-theme.mjs. Do not edit: change the`,
    "// theme's `packs` and run `npm run theme`.",
    '//',
    `// The packs of the ${theme.name} theme: what it has beyond the base.`,
    ...theme.packs.map(
      (pack) => `import { ${exportOf(pack)} } from './${pack}/index.js';`,
    ),
    '',
    `export const packs = [${theme.packs.map(exportOf).join(', ')}];`,
    '',
  ].join('\n'),
  { parser: 'babel', singleQuote: true },
);

writeFileSync(resolve(root, packsTarget), packsText);

const styled = theme.packs.filter((pack) =>
  existsSync(resolve(root, `src/packs/${pack}/styles/_index.scss`)),
);
const packStylesText = await prettier.format(
  [
    `// Generated from ${fileOf(name)} by scripts/build-theme.mjs. Do not edit: change the`,
    "// theme's `packs` and run `npm run theme`.",
    '//',
    `// The styles of the ${theme.name} theme's packs, each put in the places the`,
    "// core's styles name for a pack (03-components/core/_index.scss).",
    ...styled.map((pack) => `@use '../../../packs/${pack}/styles' as ${pack};`),
    '',
    // A theme with no pack that has styles still takes the name it is given.
    '@mixin slot($name) {',
    ...(styled.length
      ? styled.map((pack) => `  @include ${pack}.slot($name);`)
      : ['  // No pack of this theme has styles.', '  $_: $name;']),
    '}',
    '',
  ].join('\n'),
  { parser: 'scss', singleQuote: true },
);

writeFileSync(resolve(root, packStylesTarget), packStylesText);
console.log(
  `${packsTarget}: ${theme.packs.length ? theme.packs.join(', ') : 'no packs'}`,
);

// What this theme makes of each component of the core (themes/catalog.json):
//   themed    the theme says something of its own about it: values, or styles;
//   default   it says nothing, and the default theme draws it;
//   disabled  it is not in this theme: it belongs to a pack the theme does not
//             name, or the theme's file turns it off (`disabled`, with a reason).
// A gallery reads this to mark what is the default's and to leave out what is
// not there. A theme that is whole has every component of the base as its own.
const catalog = JSON.parse(
  readFileSync(resolve(root, 'themes/catalog.json'), 'utf8'),
);
const statusTarget = 'src/static/data/theme-status.json';

const unknown = Object.keys(theme.disabled).filter(
  (id) => !catalog.components.some((component) => component.id === id),
);
if (unknown.length) {
  throw new Error(`${fileOf(name)}: disabled names no component: ${unknown}`);
}

const hasStyles = (file) =>
  theme.styleFolders.some((folder) =>
    existsSync(resolve(root, `themes/${folder}/styles/_${file}.scss`)),
  );

const statusOf = (component) => {
  if (component.id in theme.disabled) {
    return { status: 'disabled', reason: theme.disabled[component.id] };
  }
  if (component.pack && !theme.packs.includes(component.pack)) {
    return {
      status: 'disabled',
      reason: `It belongs to the ${component.pack} pack, which this theme does not use.`,
    };
  }
  const own =
    theme.standalone ||
    component.tokens.some((group) => theme.own.has(group)) ||
    component.styles.some(hasStyles);
  return { status: own ? 'themed' : 'default' };
};

const status = {
  // The theme itself: where its values are from, the theme it starts from
  // (none, for one that is whole), the packs it uses, and the few values it
  // gives where it gives them.
  theme: {
    name: theme.name,
    label: theme.label,
    source: theme.source || '',
    standalone: theme.standalone,
    from: theme.from,
    packs: theme.packs,
    minimum: theme.minimum,
    // How far along the theme is, and what it is and is not, where its file
    // says: a gallery shows both wherever it names the theme.
    ...(theme.stage ? { stage: theme.stage } : {}),
    ...(theme.scope ? { scope: theme.scope } : {}),
    // What the theme is modelled on, in a sentence, and where that is to be
    // found, where its file says: a gallery that lists themes says both.
    ...(theme.about ? { about: theme.about } : {}),
    ...(theme.origin ? { origin: theme.origin } : {}),
  },
  default: DEFAULT,
  components: catalog.components.map((component) => ({
    id: component.id,
    label: component.label,
    group: component.group,
    ...(component.pack ? { pack: component.pack } : {}),
    ...statusOf(component),
  })),
};

writeFileSync(
  resolve(root, statusTarget),
  `${JSON.stringify(status, null, 2)}\n`,
);
const count = (kind) =>
  status.components.filter((component) => component.status === kind).length;
console.log(
  `${statusTarget}: ${count('themed')} themed, ${count('default')} default, ${count('disabled')} disabled`,
);
