// The Material pack: what Material Design has and no second design system does.
//
//   - the floating action button (components/material-fab-host-view.js);
//   - the navigation bar and the navigation rail, one view drawn two ways
//     (components/nav-destinations-view.js).
//
// Its styles are in styles/, loaded by src/scss/app.scss. Everything else the app
// is made of is the base, in src/app, and works without this folder.
//
// A theme says which packs it has (`packs` in themes/<name>.theme.json), and
// `npm run theme` writes the two files that load them: src/packs/index.js for
// what a pack adds to the app, and scss/…/tokens/_theme-packs.scss for its
// styles. The app adds what a pack names (src/app/traits/utils/packs.js says
// how). A theme that does not name this pack builds without any of it.
import { MaterialFabHostView } from './components/material-fab-host-view.js';
import { NavDestinationsView } from './components/nav-destinations-view.js';
import { fabOf } from './traits/fab.js';

export const materialPack = {
  name: 'material',
  frameViews: [MaterialFabHostView],
  // The app's destinations, as a navigation bar or a rail. The app says how many
  // it has; the styles go by that.
  initViews: [
    ({ pageId, initData }) =>
      new NavDestinationsView({ data: initData.navDestinations, pageId }),
  ],
  // The app's floating action button, where its model asks for one: what it says
  // and the page it leads to. null where it asks for none.
  initData: { fab: fabOf },
};
