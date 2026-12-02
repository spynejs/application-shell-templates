import { ChannelPayloadFilter, ViewStream } from 'spyne';
import SearchTmpl from './templates/search.tmpl.html';
import { SearchTraits } from 'traits/core/search-traits.js';

// The search view: Material's, a field and under it the pages found as the
// visitor types. It fills a window under 600px, and from there up it stands under
// the app bar. It is the browser's own <dialog>, opened as a modal, so the
// browser keeps the keyboard's focus inside it, closes the page behind it to the
// keyboard and to assistive technology, and gives the focus back to the button
// that opened it.
//
// It is born from a SHOW on the search channel and removes itself on the HIDE.
// It sends nothing: its field, the button that closes it and the room round it
// each say what they are in `data-search`, and the channel hears them
// (channels/channel-template-search.js). What is found comes back as RESULTS,
// and each is drawn by a view of its own.
//
// props.data: searchHost$ShapeData.
export class SearchView extends ViewStream {
  constructor(props = {}) {
    props.tagName = 'dialog';
    props.class = 'spyne-search';
    props['aria-label'] = props.data.label;
    // What the browser's own closing of it says on the UI channel.
    props.dataset = { search: 'dialog' };
    props.template = SearchTmpl;
    props.traits = [SearchTraits];
    props.channels = ['CHANNEL_TEMPLATE_SEARCH'];
    super(props);
  }

  addActionListeners() {
    const { searchId } = this.props.data;
    const own = new ChannelPayloadFilter({ searchId });

    return [
      ['CHANNEL_TEMPLATE_SEARCH_RESULTS_EVENT', 'search$OnResults', own],
      ['CHANNEL_TEMPLATE_SEARCH_HIDE_EVENT', 'search$OnHide', own],
    ];
  }

  broadcastEvents() {
    return [
      // The button that closes it, and the room round it.
      ['[data-search="close"]', 'click'],
      // The field: every change to what it holds.
      ['[data-search="query"]', 'input'],
      // The dialog itself: the browser closes one by ways of its own, such as
      // Escape and a phone's Back.
      ['.spyne-search', 'close'],
    ];
  }

  onRendered() {
    this.search$Open();
  }
}
