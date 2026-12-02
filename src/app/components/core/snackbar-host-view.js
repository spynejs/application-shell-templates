import { ViewStream } from 'spyne';
import { SnackbarTraits } from 'traits/core/snackbar-traits.js';

// Where snackbars appear: one persistent, empty region at the bottom of the app. It
// adds a snackbar when the Material channel shows one; each snackbar removes itself.
// The region is a live region, so assistive technology announces a snackbar's text
// without moving focus.
export class SnackbarHostView extends ViewStream {
  constructor(props = {}) {
    props.id = 'snackbar-host';
    props.role = 'status';
    props['aria-live'] = 'polite';
    props.traits = [SnackbarTraits];
    props.channels = ['CHANNEL_TEMPLATE_UI'];
    super(props);
  }

  addActionListeners() {
    return [['CHANNEL_TEMPLATE_UI_SNACKBAR_SHOW_EVENT', 'snackbar$OnShow']];
  }

  broadcastEvents() {
    return [];
  }

  onRendered() {}
}
