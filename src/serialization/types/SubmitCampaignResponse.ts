import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  submitCampaignResponseRequest,
  submitCampaignResponseResponse,
} from '../../api/types/SubmitCampaignResponse';
import type { CampaignResponse } from './CampaignResponse';

export const SubmitCampaignResponse: core.serialization.Schema<
  SubmitCampaignResponse.Raw,
  ElevenLabs.SubmitCampaignResponse
> = submitCampaignResponseResponse;

export declare namespace SubmitCampaignResponse {
  export interface Raw {
    campaign: CampaignResponse.Raw;
    created: boolean;
    within_calling_window: boolean;
  }
}
