import { SpyneTrait } from 'spyne';
import { SnackbarView } from 'components/core/snackbar-view.js';

export class SnackbarTraits extends SpyneTrait {
  constructor(context) {
    let traitPrefix = 'snackbar$';
    super(context, traitPrefix);
  }

  /**
   * What a snackbar's template needs, from what the channel shows. The
   * template has no logic, so presence is shaped here: `action` is there only
   * when the snackbar has one, with its words and the snackbar's number, which
   * the button carries so that a press on it is known for this snackbar's.
   */
  static snackbar$ShapeData({ snackbarId, message, actionLabel }) {
    const hasAction = typeof actionLabel === 'string' && actionLabel !== '';

    return {
      snackbarId,
      message,
      action: hasAction
        ? { label: actionLabel, attrSnackbarId: String(snackbarId) }
        : undefined,
    };
  }

  // The host adds the snackbar and keeps no handle on it; the snackbar's own
  // listeners take it away.
  static snackbar$OnShow(e) {
    const data = SnackbarTraits.snackbar$ShapeData(e.payload);

    this.appendView(new SnackbarView({ data }));
  }
}
