import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  campaignFollowUpRequestsResponseRequest,
  campaignFollowUpRequestsResponseResponse,
} from '../../api/types/CampaignFollowUpRequestsResponse';
import type { FollowUpRequestCounts } from './FollowUpRequestCounts';

export const CampaignFollowUpRequestsResponse: core.serialization.Schema<
  CampaignFollowUpRequestsResponse.Raw,
  ElevenLabs.CampaignFollowUpRequestsResponse
> = campaignFollowUpRequestsResponseResponse;

export declare namespace CampaignFollowUpRequestsResponse {
  export interface Raw {
    callbacks: FollowUpRequestCounts.Raw;
    redirects: FollowUpRequestCounts.Raw;
  }
}
