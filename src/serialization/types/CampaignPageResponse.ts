import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  campaignPageResponseRequest,
  campaignPageResponseResponse,
} from '../../api/types/CampaignPageResponse';
import type { CampaignResponse } from './CampaignResponse';

export const CampaignPageResponse: core.serialization.Schema<
  CampaignPageResponse.Raw,
  ElevenLabs.CampaignPageResponse
> = campaignPageResponseResponse;

export declare namespace CampaignPageResponse {
  export interface Raw {
    campaigns: CampaignResponse.Raw[];
    next_cursor: string | null;
    has_more: boolean;
  }
}
