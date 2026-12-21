import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { campaignVariant } from '../../api/types/CampaignVariant';

export const CampaignVariant: core.serialization.Schema<
  CampaignVariant.Raw,
  ElevenLabs.CampaignVariant
> = campaignVariant;

export declare namespace CampaignVariant {
  export type Raw = 'simple' | 'advanced';
}
