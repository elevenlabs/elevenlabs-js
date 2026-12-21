import * as core from '../../core';
import {
  BatchCallingCampaignInformation,
  batchCallingCampaignInformation,
} from './BatchCallingCampaignInformation';

export interface ConversationHistoryBatchCallModel {
  batchCallId: string;
  batchCallRecipientId: string;
  campaign?: BatchCallingCampaignInformation;
}
/**
 * zurg schema for the ConversationHistoryBatchCallModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationHistoryBatchCallModel: core.serialization.Schema<
  any,
  ConversationHistoryBatchCallModel
> = core.serialization.object({
  batchCallId: core.serialization.property('batch_call_id', core.serialization.string()),
  batchCallRecipientId: core.serialization.property(
    'batch_call_recipient_id',
    core.serialization.string(),
  ),
  campaign: core.serialization.lazy(() => batchCallingCampaignInformation).optional(),
});
export const conversationHistoryBatchCallModelResponse = conversationHistoryBatchCallModel;
export const conversationHistoryBatchCallModelRequest = conversationHistoryBatchCallModel;
