import {
  ChannelPayloadFilter,
  ViewStream,
  safeClone,
  SpyneAppProperties,
} from 'spyne';
import { PageItemCoreTraits } from 'traits/page/page-item-core-traits.js';
import { PageLeaveTraits } from 'traits/page/page-leave-traits.js';
import PageTmpl from './templates/page.tmpl.html';

export class PageView extends ViewStream {
  constructor(props = {}) {
    props.class = `spyne-page-view page-view-${props?.data?.pageId}`;
    props.channels = [['CHANNEL_ROUTE', true], 'CHANNEL_TEMPLATE_UI'];
    props.traits = [PageItemCoreTraits, PageLeaveTraits];
    props.data = safeClone(props.data);
    props.data.href = SpyneAppProperties.getHrefFromData(props.data);
    props.template = PageTmpl;

    super(props);
  }
  addActionListeners() {
    // The page marks itself as leaving on the route change, and removes itself
    // when the Material channel says the page has left. The filter is the exit
    // condition: a page that is not leaving stays.
    const isLeavingFilter = new ChannelPayloadFilter({
      payload: () => this.props.isLeaving === true,
    });

    return [
      ['CHANNEL_ROUTE_CHANGE_EVENT', 'pageLeave$OnRouteChange'],
      [
        'CHANNEL_TEMPLATE_UI_PAGE_LEFT_EVENT',
        'disposeViewStream',
        isLeavingFilter,
      ],
    ];
  }

  broadcastEvents() {
    return [['a', 'click']];
  }

  onRendered() {
    this.pageItemCore$onRendered();
  }
}
