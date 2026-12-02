import { SpyneTrait } from 'spyne';
import { NavBreadcrumbContainer } from 'components/nav/nav-breadcrumb-container.js';
import { Page404View } from 'components/pages/page-404-view.js';
import { PageView } from 'components/pages/page-view.js';

export class StageContainerTraits extends SpyneTrait {
  constructor(context) {
    let traitPrefix = 'stage$';
    super(context, traitPrefix);
  }

  static stage$OnRouteEvent(e, isDeepLink = false) {
    const { pageId, is404 } = e.payload;
    const pageLookupTable = {
      404: Page404View,
    };

    let PageClass = pageLookupTable[pageId] || PageView;
    if (is404) {
      PageClass = Page404View;
    }
    const data = e.payload;
    this.appendView(
      new PageClass({ data, isDeepLink }),
      '.spyne-page-container',
    );
  }

  /**
   * A move between pages has begun, and the channel that holds it
   * (CHANNEL_TEMPLATE_PAGES) says which kind it is: 'top-level', 'forward' or
   * 'backward'. The container that holds the pages carries the move and its
   * kind, for the styles and for anything that asks which move is on screen.
   */
  static stage$OnPageMove(e) {
    const { transition, pageMoveId } = e.payload;
    const { dataset } = this.props.el$('.spyne-page-container').el;

    dataset.pageMoveId = pageMoveId;
    dataset.pageTransition = transition;
  }

  // The page that has arrived is shown from its top. Which moves arrive so is
  // the stage's to admit (stage-container.js).
  static stage$ArriveAtTop() {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }

  // The link that skips to the content was pressed. The stage holds the page, so
  // it takes the focus itself: the keyboard goes on from the top of the page's
  // content, past the app bar. Nothing is loaded and the address does not change.
  static stage$OnSkipToContent() {
    this.props.el.focus();
  }

  static stage$OnAppInitEvent(e) {
    this.stage$OnRouteEvent(e, true);
  }

  static stage$OnRendered() {
    this.appendView(new NavBreadcrumbContainer(), '.slot-page');
  }
}
