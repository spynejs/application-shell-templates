import { ViewStream } from 'spyne';
import HeroTmpl from './templates/hero.tmpl.html';
export class HeroView extends ViewStream {
  constructor(props = {}) {
    props.class = props.pageType
      ? `spyne-hero-component spyne-hero-component--${props.pageType}`
      : 'spyne-hero-component';
    props.tagName = 'article';

    props.template = HeroTmpl;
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
