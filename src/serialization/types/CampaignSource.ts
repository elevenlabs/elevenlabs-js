import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { campaignSource } from '../../api/types/CampaignSource';

export const CampaignSource: core.serialization.Schema<
  CampaignSource.Raw,
  ElevenLabs.CampaignSource
> = campaignSource;

export declare namespace CampaignSource {
  export type Raw = 'ui' | 'api';
}
