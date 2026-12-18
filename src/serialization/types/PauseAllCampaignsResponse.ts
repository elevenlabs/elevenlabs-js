import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  pauseAllCampaignsResponseRequest,
  pauseAllCampaignsResponseResponse,
} from '../../api/types/PauseAllCampaignsResponse';

export const PauseAllCampaignsResponse: core.serialization.Schema<
  PauseAllCampaignsResponse.Raw,
  ElevenLabs.PauseAllCampaignsResponse
> = pauseAllCampaignsResponseResponse;

export declare namespace PauseAllCampaignsResponse {
  export interface Raw {
    paused_campaign_ids: string[];
  }
}
