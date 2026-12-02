import { SpyneTrait } from 'spyne';
import { SearchView } from 'components/core/search-view.js';
import { iconPath } from 'traits/utils/icons.js';

export class SearchHostTraits extends SpyneTrait {
  constructor(context) {
    let traitPrefix = 'searchHost$';
    super(context, traitPrefix);
  }

  /**
   * What the search view's template needs, from what the channel shows: its
   * words, each where the template writes it as an attribute, and the shape of
   * the icon on the button that closes it.
   */
  static searchHost$ShapeData({
    searchId,
    label = '',
    placeholder = '',
    closeLabel = '',
  }) {
    return {
      searchId,
      label,
      attrLabel: label,
      attrPlaceholder: placeholder,
      attrCloseLabel: closeLabel,
      attrCloseIconPath: iconPath('arrow_back'),
    };
  }

  // The region adds the search view and keeps no handle on it; the view's own
  // listener takes it away.
  static searchHost$OnShow(e) {
    const data = SearchHostTraits.searchHost$ShapeData(e.payload);

    this.appendView(new SearchView({ data }));
  }
}
