import { SpyneTrait } from 'spyne';

export class DialogTraits extends SpyneTrait {
  constructor(context) {
    let traitPrefix = 'dialog$';
    super(context, traitPrefix);
  }

  // Opened as a modal: the browser puts it over everything, moves the focus to
  // its first button, and remembers where the focus was.
  static dialog$Open() {
    this.props.el.showModal();
  }

  // One of its buttons, or the scrim round it. The pressed element says the
  // answer.
  static dialog$OnPress(e) {
    this.dialog$AskToClose(e.payload.answer);
  }

  // The browser closed it by a way of its own. It was not answered: dismissed.
  static dialog$OnClosedByBrowser() {
    this.dialog$AskToClose('dismiss');
  }

  // The dialog does not close itself. It says how it was answered, and the
  // channel answers: the asking view and this dialog then hear the same thing.
  static dialog$AskToClose(answer) {
    const { dialogId } = this.props.data;
    const action = 'CHANNEL_TEMPLATE_UI_DIALOG_CLOSE_REQUEST';

    this.sendInfoToChannel('CHANNEL_TEMPLATE_UI', { dialogId, answer }, action);
  }

  // Answered: by a button, by Escape, by a move to another page, or because
  // another dialog was asked for. Closing it first is what has the browser give
  // the focus back to where it was; then nothing of the dialog is left.
  static dialog$OnAnswer() {
    this.props.el.close();
    this.disposeViewStream();
  }
}
