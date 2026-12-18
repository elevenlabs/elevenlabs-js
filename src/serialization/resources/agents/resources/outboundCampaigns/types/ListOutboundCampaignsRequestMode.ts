import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import { listOutboundCampaignsRequestMode } from '../../../../../../api/resources/agents/resources/outboundCampaigns/types/ListOutboundCampaignsRequestMode';

export const ListOutboundCampaignsRequestMode: core.serialization.Schema<
  ListOutboundCampaignsRequestMode.Raw,
  ElevenLabs.agents.outboundCampaigns.ListOutboundCampaignsRequestMode
> = listOutboundCampaignsRequestMode;

export declare namespace ListOutboundCampaignsRequestMode {
  export type Raw = 'voice' | 'message';
}
