import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { campaignConversationType } from '../../api/types/CampaignConversationType';

export const CampaignConversationType: core.serialization.Schema<
  CampaignConversationType.Raw,
  ElevenLabs.CampaignConversationType
> = campaignConversationType;

export declare namespace CampaignConversationType {
  export type Raw = 'initial' | 'retry' | 'callback' | 'redirect' | 'inbound';
}
