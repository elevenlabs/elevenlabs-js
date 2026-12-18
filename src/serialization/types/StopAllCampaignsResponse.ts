import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  stopAllCampaignsResponseRequest,
  stopAllCampaignsResponseResponse,
} from '../../api/types/StopAllCampaignsResponse';

export const StopAllCampaignsResponse: core.serialization.Schema<
  StopAllCampaignsResponse.Raw,
  ElevenLabs.StopAllCampaignsResponse
> = stopAllCampaignsResponseResponse;

export declare namespace StopAllCampaignsResponse {
  export interface Raw {
    stopped_campaign_ids: string[];
    stopping_campaign_ids: string[];
  }
}
