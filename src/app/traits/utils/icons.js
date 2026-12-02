/**
 * The app's icons, by name.
 *
 * The app draws an icon as an SVG path, in place, from its name. It holds no
 * drawings of its own: a set of icons gives them, with `registerIcons`, once,
 * before the app starts (the Material pack does: packs/material/index.js). With
 * no set given, no name has an icon, and nothing is drawn where one is asked for.
 */
let shapes = {};
let shapesFilled = {};

/**
 * Gives the app its icons: `outlined`, each name's shape as the `d` of an SVG
 * path, and `filled`, the filled shape of those names that have one. A set
 * given later takes the place of the one before.
 */
export const registerIcons = (outlined = {}, filled = {}) => {
  shapes = outlined;
  shapesFilled = filled;
};

/**
 * The shape of the icon of that name, as the `d` of an SVG path; an empty string
 * where this app has no icon of that name, so nothing is drawn.
 */
export const iconPath = (name) =>
  typeof name === 'string' && Object.hasOwn(shapes, name) ? shapes[name] : '';

/** Whether this app has an icon of that name. */
export const hasIcon = (name) => iconPath(name) !== '';

/**
 * The filled shape of the icon of that name: what is drawn for the destination
 * you are on, in a navigation bar or rail.
 *
 * Where the set has no filled drawing of it, the outlined shape is given, so a
 * selected icon is never missing; an empty string where this app has no icon of
 * that name at all.
 */
export const iconPathFilled = (name) =>
  typeof name === 'string' && Object.hasOwn(shapesFilled, name)
    ? shapesFilled[name]
    : iconPath(name);
