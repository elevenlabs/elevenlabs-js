import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  campaignCallsResponseRequest,
  campaignCallsResponseResponse,
} from '../../api/types/CampaignCallsResponse';
import type { CallView } from './CallView';

export const CampaignCallsResponse: core.serialization.Schema<
  CampaignCallsResponse.Raw,
  ElevenLabs.CampaignCallsResponse
> = campaignCallsResponseResponse;

export declare namespace CampaignCallsResponse {
  export interface Raw {
    calls: CallView.Raw[];
    next_cursor: string | null;
    has_more: boolean;
  }
}
