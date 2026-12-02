import { SpyneTrait } from 'spyne';
import { NavMenuDrawerView } from 'components/nav/nav-menu-drawer-view.js';

export class UIMenuDrawerViewTraits extends SpyneTrait {
  constructor(context) {
    let traitPrefix = 'uiMenuDrawer$';
    super(context, traitPrefix);
  }

  static uiMenuDrawer$addContent(e) {
    const data = e.payload.initData.navLinks;
    this.appendView(
      new NavMenuDrawerView({ data }),
      '.spyne-menu-drawer__panel',
    );
    this.uiMenuDrawer$SetActiveLink(e);
  }

  static uiMenuDrawer$onShowMenuDrawerEvent(e) {
    const { action } = e;
    const showDrawer = action === 'CHANNEL_MENU_DRAWER__SHOW_EVENT';
    this.props.el$.toggleClass('open', showDrawer);

    // Opening moves focus to the first destination (Material's "initial focus").
    if (showDrawer === true) {
      this.props.el$('a.spyne-nav').els[0]?.focus();
    }
    this.uiMenuDrawer$SetActiveLink(e);
  }

  static uiMenuDrawer$SetActiveLink(e) {
    const { routeData } = e.payload;
    if (routeData === undefined) {
      return;
    }

    const { pageId, topicId = '' } = routeData;
    const activeSel = `a.spyne-nav[data-page-id='${pageId}'][data-topic-id='${topicId}']`;
    this.props.el$('a.spyne-nav').setActiveItem('selected', activeSel);
  }
}
