import { SpyneTrait } from 'spyne';
import { UIHeaderView } from 'components/ui-elements/ui-header-view.js';
import { UISkipLinkView } from 'components/ui-elements/ui-skip-link-view.js';
import { UIMenuDrawerView } from 'components/ui-elements/ui-menu-drawer-view.js';
import { StageContainer } from 'components/stage-container.js';
import { UIFooterView } from 'components/ui-elements/ui-footer-view.js';
import { SnackbarHostView } from 'components/core/snackbar-host-view.js';
import { DialogHostView } from 'components/core/dialog-host-view.js';
import { SearchHostView } from 'components/core/search-host-view.js';
import { TooltipHostView } from 'components/core/tooltip-host-view.js';
import { LocalStorageNullView } from 'components/ui-elements/null-views/local-storage-null-view.js';
import { PageTitleNullView } from 'components/ui-elements/null-views/page-title-null-view.js';
import { packList } from 'traits/utils/packs.js';

export class AppContainerTraits extends SpyneTrait {
  constructor(context) {
    let traitPrefix = 'app$';
    super(context, traitPrefix);
  }

  static app$SetTheme(theme = 'dark', props = this.props) {
    props.el.dataset.theme = theme;
  }

  static app$OnLocalStorageEvent(e) {
    const { theme } = e.payload;
    this.app$SetTheme(theme);
  }

  static app$OnSettingsEvent(e) {
    const { settingsType, settingsValue } = e.payload;

    // CHANNEL_APP holds the mode; this view only applies it. Flipping the
    // attribute locally would drift from what the storage channel persisted.
    if (settingsType === 'theme') {
      this.app$SetTheme(settingsValue);
    }
  }

  /**
   * The app's destinations. The app says how many it has (`data-destinations`),
   * and a pack's styles go by that: Material gives a navigation bar to three to
   * five destinations, and room is made for it on the page only where there is
   * one (packs/material/styles/_navigation-bar.scss). The views a pack draws
   * from the app's first data are added here.
   */
  static app$OnAppInitEvent(e) {
    const { pageId, initData } = e.payload;

    this.props.el.dataset.destinations = initData.navDestinations.length;
    packList('initViews').forEach((view) =>
      this.appendView(view({ pageId, initData })),
    );
  }

  static app$OnAppViewRendered() {
    // First, so that it is the first thing the keyboard reaches.
    this.appendView(new UISkipLinkView());
    this.appendView(new UIHeaderView());
    this.appendView(new UIMenuDrawerView());
    this.appendView(new StageContainer());
    this.appendView(new UIFooterView());
    this.appendView(new SnackbarHostView());
    this.appendView(new DialogHostView());
    this.appendView(new SearchHostView());
    // A pack's own regions of the frame.
    packList('frameViews').forEach((View) => this.appendView(new View()));
    this.appendView(new TooltipHostView());
    new LocalStorageNullView().appendToNull();
    new PageTitleNullView().appendToNull();
    packList('nullViews').forEach((View) => new View().appendToNull());
  }
}
