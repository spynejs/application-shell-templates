import { SpyneAppProperties } from 'spyne';

/**
 * The app's packs: what a design system has that the base does not.
 *
 * A pack is a plain object, registered in src/index.js before the app starts:
 *
 *   SpyneAppProperties.setProp('packs', [materialPack]);
 *
 * It names what it adds to the app, and the app adds it where it adds its own:
 *
 *   - `frameViews`: view classes for the app's frame, appended to the app's
 *     container once, as it renders, after the base's own regions.
 *   - `initViews`: functions that are given what the app's first data says
 *     (`{ pageId, initData }`) and return a view, appended to the container then.
 *   - `nullViews`: view classes with no presence of their own (appendToNull).
 *   - `initData`: functions by key, each given the app's model and the function
 *     that makes a page's address, whose answers are added to the app's first
 *     data under those keys.
 *
 * With no pack registered every list is empty, and the app is the base alone.
 */
const packs = () => SpyneAppProperties.getProp('packs') || [];

/** Everything the packs give under that key, in the packs' order. */
export const packList = (key) => packs().flatMap((pack) => pack[key] || []);

/** The packs' additions to the app's first data. */
export const packInitData = (...args) =>
  Object.assign(
    {},
    ...packs().map((pack) =>
      Object.fromEntries(
        Object.entries(pack.initData || {}).map(([key, shape]) => [
          key,
          shape(...args),
        ]),
      ),
    ),
  );
