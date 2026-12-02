import { SpyneTrait } from 'spyne';

export class SnackbarViewTraits extends SpyneTrait {
  constructor(context) {
    let traitPrefix = 'snackbarView$';
    super(context, traitPrefix);
  }

  // Its action was pressed. The snackbar does nothing itself: it says so to the
  // channel, which tells the view that asked and hides the snackbar.
  static snackbarView$OnAction() {
    const { snackbarId } = this.props.data;
    const action = 'CHANNEL_TEMPLATE_UI_SNACKBAR_ACTION_REQUEST';

    this.sendInfoToChannel('CHANNEL_TEMPLATE_UI', { snackbarId }, action);
  }
}
