import * as core from '../../../../../../core';

export const ListOutboundCampaignsRequestMode = {
  Voice: 'voice',
  Message: 'message',
} as const;

export type ListOutboundCampaignsRequestMode =
  (typeof ListOutboundCampaignsRequestMode)[keyof typeof ListOutboundCampaignsRequestMode];

export const listOutboundCampaignsRequestMode: core.serialization.Schema<
  any,
  ListOutboundCampaignsRequestMode
> = core.serialization.enum_(['voice', 'message']);
