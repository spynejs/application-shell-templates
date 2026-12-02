import { SpyneTrait } from 'spyne';
import { SearchResultsView } from 'components/core/search-results-view.js';

export class SearchTraits extends SpyneTrait {
  constructor(context) {
    let traitPrefix = 'search$';
    super(context, traitPrefix);
  }

  // Opened as a modal: the browser puts it over everything and remembers where
  // the focus was. The focus goes to the field, which is what the view is for,
  // and not to the button before it.
  static search$Open() {
    this.props.el.showModal();
    this.props.el$('.spyne-search__input').el.focus();
  }

  // What was found for what the field now holds. This view only adds it; what
  // was found before takes itself away (search-results-view.js).
  static search$OnResults(e) {
    this.appendView(
      new SearchResultsView({ data: e.payload }),
      '.spyne-search__results',
    );
  }

  // Hidden: by its button, a press outside it, Escape, or a move to another
  // page. Closing it first is what has the browser give the focus back to where
  // it was; then nothing of the view is left.
  static search$OnHide() {
    this.props.el.close();
    this.disposeViewStream();
  }
}
