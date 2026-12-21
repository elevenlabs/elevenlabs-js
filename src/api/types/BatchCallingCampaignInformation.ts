import * as core from '../../core';
import { CampaignConversationType, campaignConversationType } from './CampaignConversationType';

export interface BatchCallingCampaignInformation {
  campaignId: string;
  campaignLeadId: string;
  coldAttempt?: number;
  conversationType?: CampaignConversationType;
}
/**
 * zurg schema for the BatchCallingCampaignInformation model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const batchCallingCampaignInformation: core.serialization.Schema<
  any,
  BatchCallingCampaignInformation
> = core.serialization.object({
  campaignId: core.serialization.property('campaign_id', core.serialization.string()),
  campaignLeadId: core.serialization.property('campaign_lead_id', core.serialization.string()),
  coldAttempt: core.serialization.property('cold_attempt', core.serialization.number().optional()),
  conversationType: core.serialization.property(
    'conversation_type',
    core.serialization.lazy(() => campaignConversationType).optional(),
  ),
});
export const batchCallingCampaignInformationResponse = batchCallingCampaignInformation;
export const batchCallingCampaignInformationRequest = batchCallingCampaignInformation;
