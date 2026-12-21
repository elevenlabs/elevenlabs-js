import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { campaignStatus } from '../../api/types/CampaignStatus';

export const CampaignStatus: core.serialization.Schema<
  CampaignStatus.Raw,
  ElevenLabs.CampaignStatus
> = campaignStatus;

export declare namespace CampaignStatus {
  export type Raw =
    | 'draft'
    | 'active'
    | 'paused'
    | 'stopping'
    | 'stopped'
    | 'completed'
    | 'failed'
    | 'attention';
}
