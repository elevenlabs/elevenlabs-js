import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  batchCallingCampaignInformationRequest,
  batchCallingCampaignInformationResponse,
} from '../../api/types/BatchCallingCampaignInformation';
import type { CampaignConversationType } from './CampaignConversationType';

export const BatchCallingCampaignInformation: core.serialization.Schema<
  BatchCallingCampaignInformation.Raw,
  ElevenLabs.BatchCallingCampaignInformation
> = batchCallingCampaignInformationResponse;

export declare namespace BatchCallingCampaignInformation {
  export interface Raw {
    campaign_id: string;
    campaign_lead_id: string;
    cold_attempt?: number | null;
    conversation_type?: CampaignConversationType.Raw | null;
  }
}
