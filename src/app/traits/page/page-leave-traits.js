import { SpyneTrait } from 'spyne';

/**
 * How a page leaves: the page that is
 * leaving fades out, and only then is it removed and the next one shown.
 *
 * A page still carries its own exit. On the route change it marks itself as
 * leaving; the fade is CSS on that class. It removes itself when the Material
 * channel says the page has left (the listener and its filter are declared in
 * the view), so the wait is the channel's and nothing here keeps time.
 */
export class PageLeaveTraits extends SpyneTrait {
  constructor(context) {
    let traitPrefix = 'pageLeave$';
    super(context, traitPrefix);
  }

  static pageLeave$OnRouteChange() {
    this.props.isLeaving = true;
    this.props.el$.addClass('is-leaving');
  }
}
