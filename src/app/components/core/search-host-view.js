import { ViewStream } from 'spyne';
import { SearchHostTraits } from 'traits/core/search-host-traits.js';

// Where the app's search view appears: one persistent, empty region. It adds the
// search view when the search channel shows one; the view removes itself when the
// channel hides it. The region takes no room: an open search view is drawn by the
// browser over the whole window, wherever it is in the page.
//
// Anything opens search by being marked for it: an element with
// `data-search="open"`, in a view that broadcasts its click
// (channels/channel-template-search.js).
export class SearchHostView extends ViewStream {
  constructor(props = {}) {
    props.id = 'search-host';
    props.traits = [SearchHostTraits];
    props.channels = ['CHANNEL_TEMPLATE_SEARCH'];
    super(props);
  }

  addActionListeners() {
    return [['CHANNEL_TEMPLATE_SEARCH_SHOW_EVENT', 'searchHost$OnShow']];
  }

  broadcastEvents() {
    return [];
  }

  onRendered() {}
}
