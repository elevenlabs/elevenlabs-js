import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { conversationHistoryTranscriptToolCallWebhookDetailsType } from '../../api/types/ConversationHistoryTranscriptToolCallWebhookDetailsType';

export const ConversationHistoryTranscriptToolCallWebhookDetailsType: core.serialization.Schema<
  ConversationHistoryTranscriptToolCallWebhookDetailsType.Raw,
  ElevenLabs.ConversationHistoryTranscriptToolCallWebhookDetailsType
> = conversationHistoryTranscriptToolCallWebhookDetailsType;

export declare namespace ConversationHistoryTranscriptToolCallWebhookDetailsType {
  export type Raw = 'webhook';
}
