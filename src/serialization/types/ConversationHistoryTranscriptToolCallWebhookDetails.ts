import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationHistoryTranscriptToolCallWebhookDetailsRequest,
  conversationHistoryTranscriptToolCallWebhookDetailsResponse,
} from '../../api/types/ConversationHistoryTranscriptToolCallWebhookDetails';
import type { ConversationHistoryTranscriptToolCallWebhookDetailsType } from './ConversationHistoryTranscriptToolCallWebhookDetailsType';

export const ConversationHistoryTranscriptToolCallWebhookDetails: core.serialization.Schema<
  ConversationHistoryTranscriptToolCallWebhookDetails.Raw,
  ElevenLabs.ConversationHistoryTranscriptToolCallWebhookDetails
> =
  conversationHistoryTranscriptToolCallWebhookDetailsResponse as unknown as core.serialization.Schema<
    ConversationHistoryTranscriptToolCallWebhookDetails.Raw,
    ElevenLabs.ConversationHistoryTranscriptToolCallWebhookDetails
  >;

export declare namespace ConversationHistoryTranscriptToolCallWebhookDetails {
  export interface Raw {
    type?: ConversationHistoryTranscriptToolCallWebhookDetailsType.Raw | null;
    method: string;
    url: string;
    headers?: Record<string, string> | null;
    path_params?: Record<string, string> | null;
    query_params?: Record<string, string> | null;
    body?: string | null;
  }
}
