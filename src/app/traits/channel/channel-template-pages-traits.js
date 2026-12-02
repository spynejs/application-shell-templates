import { SpyneTrait, ChannelPayloadFilter } from 'spyne';

export class ChannelTemplatePagesTraits extends SpyneTrait {
  constructor(context) {
    let traitPrefix = 'channelTemplatePages$';
    super(context, traitPrefix);
  }

  static channelTemplatePages$IdleMove() {
    return { pageMoveId: 0, transition: null, from: null, phase: 'idle' };
  }

  static channelTemplatePages$OnRegistered() {
    // A replaying channel gives its first subscriber something to receive.
    this.channelTemplatePages$SendMove();

    const leavingFilter = new ChannelPayloadFilter({
      action: 'CHANNEL_TEMPLATE_UI_PAGE_LEAVING_EVENT',
    });

    this.getChannel('CHANNEL_TEMPLATE_UI', leavingFilter).subscribe(
      this.channelTemplatePages$OnPageLeaving.bind(this),
    );

    const leftFilter = new ChannelPayloadFilter({
      action: 'CHANNEL_TEMPLATE_UI_PAGE_LEFT_EVENT',
    });

    this.getChannel('CHANNEL_TEMPLATE_UI', leftFilter).subscribe(
      this.channelTemplatePages$OnPageLeft.bind(this),
    );
  }

  // The state, whole, on every change.
  static channelTemplatePages$SendMove() {
    const action = 'CHANNEL_TEMPLATE_PAGES_MOVE_EVENT';
    this.sendChannelPayload(action, { ...this.props.move });
  }

  static channelTemplatePages$SetPhase(phase) {
    this.props.move = { ...this.props.move, phase };
    this.channelTemplatePages$SendMove();
  }

  // A move has begun: it replaces whatever move was held.
  static channelTemplatePages$OnPageLeaving(e) {
    const { pageMoveId, transition, from } = e.payload;

    this.props.move = { pageMoveId, transition, from, phase: 'leaving' };
    this.channelTemplatePages$SendMove();
  }

  // The leaving page's time is up. Only the move that is held can end; the end of
  // an earlier one, overtaken by a second move, changes nothing here.
  static channelTemplatePages$OnPageLeft(e) {
    if (e.payload.pageMoveId === this.props.move.pageMoveId) {
      this.channelTemplatePages$SetPhase('left');
    }
  }
}
