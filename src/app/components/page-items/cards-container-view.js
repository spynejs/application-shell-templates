import { ViewStream } from 'spyne';
import CardsContainerTmpl from './templates/cards-container-view.tmpl.html';

export class CardsContainerView extends ViewStream {
  constructor(props = {}) {
    props.tagName = 'ul';
    props.class = 'spyne-cards-container spyne-card-list';
    props['aria-label'] = 'cards';
    props.template = CardsContainerTmpl;
    super(props);
  }

  addActionListeners() {
    return [];
  }

  broadcastEvents() {
    return [];
  }

  onRendered() {}
}
