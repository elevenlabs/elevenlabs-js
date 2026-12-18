import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationHistoryTranscriptToolCallCommonModelInputToolDetailsRequest,
  conversationHistoryTranscriptToolCallCommonModelInputToolDetailsResponse,
} from '../../api/types/ConversationHistoryTranscriptToolCallCommonModelInputToolDetails';
import type { ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsInput as _ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsInput } from './ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsInput';
import type { ConversationHistoryTranscriptToolCallClientDetails as _ConversationHistoryTranscriptToolCallClientDetails } from './ConversationHistoryTranscriptToolCallClientDetails';
import type { ConversationHistoryTranscriptToolCallMcpDetails as _ConversationHistoryTranscriptToolCallMcpDetails } from './ConversationHistoryTranscriptToolCallMcpDetails';
import type { ConversationHistoryTranscriptToolCallWebhookDetails as _ConversationHistoryTranscriptToolCallWebhookDetails } from './ConversationHistoryTranscriptToolCallWebhookDetails';

export const ConversationHistoryTranscriptToolCallCommonModelInputToolDetails: core.serialization.Schema<
  ConversationHistoryTranscriptToolCallCommonModelInputToolDetails.Raw,
  ElevenLabs.ConversationHistoryTranscriptToolCallCommonModelInputToolDetails
> = conversationHistoryTranscriptToolCallCommonModelInputToolDetailsResponse;

export declare namespace ConversationHistoryTranscriptToolCallCommonModelInputToolDetails {
  export type Raw =
    | ConversationHistoryTranscriptToolCallCommonModelInputToolDetails.Webhook
    | ConversationHistoryTranscriptToolCallCommonModelInputToolDetails.Client
    | ConversationHistoryTranscriptToolCallCommonModelInputToolDetails.Mcp
    | ConversationHistoryTranscriptToolCallCommonModelInputToolDetails.ApiIntegrationWebhook;

  export interface Webhook extends _ConversationHistoryTranscriptToolCallWebhookDetails.Raw {
    type: 'webhook';
  }
  export type Client = Omit<_ConversationHistoryTranscriptToolCallClientDetails.Raw, 'type'> & {
    type: 'client';
  };
  export type Mcp = Omit<_ConversationHistoryTranscriptToolCallMcpDetails.Raw, 'type'> & {
    type: 'mcp';
  };
  export type ApiIntegrationWebhook = Omit<
    _ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsInput.Raw,
    'type'
  > & {
    type: 'api_integration_webhook';
  };
}
