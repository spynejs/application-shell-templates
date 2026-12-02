// The Material Symbols pack: a set of icons, by Material Symbols' own names.
//
// The app draws an icon from its name and holds no drawings of its own
// (src/app/traits/utils/icons.js). This pack gives it a set: the names a model
// writes (`icon`, `navIcon`, `leadingIcon`) are names of this one. Loading this
// file is what registers the set, so a test of anything that draws an icon loads
// it too.
//
// It is a pack of its own, apart from the Material pack, because a theme that
// draws nothing else of Material's may still use these icons. A theme with a set
// of its own would name that pack in its place.
import { registerIcons } from 'traits/utils/icons.js';
import { ICON_SHAPES } from './icon-shapes.js';
import { ICON_SHAPES_FILLED } from './icon-shapes-filled.js';

registerIcons(ICON_SHAPES, ICON_SHAPES_FILLED);

// It adds no views and no data: the icons are all it gives.
export const materialSymbolsPack = {
  name: 'material-symbols',
};
