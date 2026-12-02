// The extractor: writes themes/material.theme.json from Google's token package.
//
//   node scripts/extract-material-theme.mjs
//
// It compiles themes/material/extract.scss, which reads @material/web's Sass
// tokens through themes/material/_google-tokens.scss, and collects every value
// that file declares: the system tokens under their neutral names, Google's names
// as references to them, and each component's tokens. Run it when the package's
// version changes; then `npm run theme` to write the values the styles read.
//
// A value is kept as the text Sass writes for it ("40px", "#6750a4",
// "var(--spyne-color-accent)"), so the build that reads the file gets the same
// number, color or reference the package gave.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as sass from 'sass';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const out = resolve(root, 'themes/material.theme.json');

// The reader's variables that are the system's, and the name each takes in the
// file. Every other variable is one component's tokens. `color-roles` is the
// reader's own table of names and is not a value of the theme.
const SYSTEM = {
  'sys-static': 'static',
  'sys-color-light': 'color-light',
  'sys-color-dark': 'color-dark',
  'sys-color-derived': 'color-derived',
  'sys-alias': 'alias',
};
const SKIPPED = ['color-roles'];

// The component tokens that are the Material pack's and not the theme's: the FAB,
// the navigation bar and a rail's destination. They are written to the pack, so
// that any theme which names the pack has them.
const PACK = 'material';
const PACK_TOKENS = ['extended-fab', 'navigation-bar', 'navigation-rail-item'];
const packOut = resolve(root, `src/packs/${PACK}/tokens.json`);
const packComponents = {};

const system = {};
const components = {};

function put(target, path, value) {
  let at = target;
  path.slice(0, -1).forEach((key) => {
    at[key] = at[key] || {};
    at = at[key];
  });
  at[path[path.length - 1]] = value;
}

sass.compile(resolve(root, 'themes/material/extract.scss'), {
  loadPaths: [resolve(root, 'node_modules')],
  logger: sass.Logger.silent,
  functions: {
    'emit($path, $text, $type)': ([path, text, type]) => {
      const keys = path.asList.toArray().map((key) => key.assertString().text);
      let value = text.assertString().text;
      // A list is written without its brackets. One with commas needs them in a
      // map, where a comma ends an entry; one with spaces is left bare.
      if (
        type.assertString().text === 'list' &&
        !value.startsWith('(') &&
        value.includes(',')
      ) {
        value = `(${value})`;
      }
      const [name, ...rest] = keys;
      if (SKIPPED.includes(name)) {
        return sass.sassNull;
      }
      if (SYSTEM[name]) {
        put(system, [SYSTEM[name], ...rest], value);
      } else if (PACK_TOKENS.includes(name)) {
        put(packComponents, [name, ...rest], value);
      } else {
        put(components, [name, ...rest], value);
      }
      return sass.sassNull;
    },
  },
});

const pkg = JSON.parse(
  readFileSync(
    resolve(root, 'node_modules/@material/web/package.json'),
    'utf8',
  ),
);

const theme = {
  name: 'material',
  label: 'Material Design 3',
  version: 1,
  standalone: true,
  packs: ['material', 'material-symbols'],
  source: `${pkg.name} ${pkg.version} (${pkg.license}), tokens/versions/latest/sass`,
  system,
  components,
};

writeFileSync(out, `${JSON.stringify(theme, null, 2)}\n`);
writeFileSync(
  packOut,
  `${JSON.stringify(
    {
      pack: PACK,
      source: theme.source,
      components: packComponents,
    },
    null,
    2,
  )}\n`,
);

const count = (value) =>
  typeof value === 'string'
    ? 1
    : Object.values(value).reduce((sum, inner) => sum + count(inner), 0);
console.log(
  `themes/material.theme.json: ${count(system)} system values, ` +
    `${Object.keys(components).length} component maps, ${count(components)} component values`,
);
