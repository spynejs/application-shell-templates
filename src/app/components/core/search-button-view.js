import { ViewStream } from 'spyne';
import SearchButtonTmpl from './templates/search-button.tmpl.html';

// The button that opens search: an icon button at the end of the app bar, there
// only in an app whose model asks for search (traits/utils/search.js).
//
// It does nothing itself. It says what it is for in `data-search`, and
// the search channel hears its click (channels/channel-template-search.js). It
// shows no words, so its name is shown as a tooltip
// (material/tooltip-host-view.js).
//
// props.data: { label, attrIconPath }.
export class SearchButtonView extends ViewStream {
  constructor(props = {}) {
    props.id = 'search-button';
    props.tagName = 'button';
    props.type = 'button';
    props.class = 'spyne-icon-button spyne-search-button';
    props['aria-label'] = props.data.label;
    props['aria-haspopup'] = 'dialog';
    props.dataset = { search: 'open', tooltip: 'true' };
    props.template = SearchButtonTmpl;
    super(props);
  }

  addActionListeners() {
    return [];
  }

  broadcastEvents() {
    // The click opens search. The other four are for the tooltip: when the
    // pointer and the focus come and go.
    return [
      ['#search-button', 'click'],
      ['#search-button', 'pointerenter'],
      ['#search-button', 'pointerleave'],
      ['#search-button', 'focus'],
      ['#search-button', 'blur'],
    ];
  }

  onRendered() {}
}
