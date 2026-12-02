import { ViewStream } from 'spyne';
import { DialogHostTraits } from 'traits/core/dialog-host-traits.js';

// Where the app's dialog appears: one persistent, empty region. It adds a dialog
// when the Material channel shows one; each dialog removes itself when it is
// answered. The region takes no room: an open dialog is drawn by the browser over
// the whole window, wherever it is in the page.
//
// A view asks for a dialog with a request on the Material channel, and hears the
// answer there (channels/channel-template-ui.js):
//
//   this.sendInfoToChannel('CHANNEL_TEMPLATE_UI', { name, headline, text,
//     confirmLabel, dismissLabel }, 'CHANNEL_TEMPLATE_UI_DIALOG_REQUEST');
//
//   ['CHANNEL_TEMPLATE_UI_DIALOG_ANSWER_EVENT', 'myView$OnAnswer', ownName]
//
// The dialog does nothing but ask: what an answer means is the asking view's.
export class DialogHostView extends ViewStream {
  constructor(props = {}) {
    props.id = 'dialog-host';
    props.traits = [DialogHostTraits];
    props.channels = ['CHANNEL_TEMPLATE_UI'];
    super(props);
  }

  addActionListeners() {
    return [['CHANNEL_TEMPLATE_UI_DIALOG_SHOW_EVENT', 'dialogHost$OnShow']];
  }

  broadcastEvents() {
    return [];
  }

  onRendered() {}
}
