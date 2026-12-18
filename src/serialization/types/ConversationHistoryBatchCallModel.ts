import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationHistoryBatchCallModelRequest,
  conversationHistoryBatchCallModelResponse,
} from '../../api/types/ConversationHistoryBatchCallModel';
import type { BatchCallingCampaignInformation } from './BatchCallingCampaignInformation';

export const ConversationHistoryBatchCallModel: core.serialization.Schema<
  ConversationHistoryBatchCallModel.Raw,
  ElevenLabs.ConversationHistoryBatchCallModel
> = conversationHistoryBatchCallModelResponse;

export declare namespace ConversationHistoryBatchCallModel {
  export interface Raw {
    batch_call_id: string;
    batch_call_recipient_id: string;
    campaign?: BatchCallingCampaignInformation.Raw | null;
  }
}
