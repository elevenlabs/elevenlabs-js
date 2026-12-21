import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationHistoryTranscriptToolCallCommonModelOutputToolDetailsRequest,
  conversationHistoryTranscriptToolCallCommonModelOutputToolDetailsResponse,
} from '../../api/types/ConversationHistoryTranscriptToolCallCommonModelOutputToolDetails';
import type { ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutput as _ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutput } from './ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutput';
import type { ConversationHistoryTranscriptToolCallClientDetails as _ConversationHistoryTranscriptToolCallClientDetails } from './ConversationHistoryTranscriptToolCallClientDetails';
import type { ConversationHistoryTranscriptToolCallMcpDetails as _ConversationHistoryTranscriptToolCallMcpDetails } from './ConversationHistoryTranscriptToolCallMcpDetails';
import type { ConversationHistoryTranscriptToolCallWebhookDetails as _ConversationHistoryTranscriptToolCallWebhookDetails } from './ConversationHistoryTranscriptToolCallWebhookDetails';

export const ConversationHistoryTranscriptToolCallCommonModelOutputToolDetails: core.serialization.Schema<
  ConversationHistoryTranscriptToolCallCommonModelOutputToolDetails.Raw,
  ElevenLabs.ConversationHistoryTranscriptToolCallCommonModelOutputToolDetails
> = conversationHistoryTranscriptToolCallCommonModelOutputToolDetailsResponse;

export declare namespace ConversationHistoryTranscriptToolCallCommonModelOutputToolDetails {
  export type Raw =
    | ConversationHistoryTranscriptToolCallCommonModelOutputToolDetails.Webhook
    | ConversationHistoryTranscriptToolCallCommonModelOutputToolDetails.Client
    | ConversationHistoryTranscriptToolCallCommonModelOutputToolDetails.Mcp
    | ConversationHistoryTranscriptToolCallCommonModelOutputToolDetails.ApiIntegrationWebhook;

  export interface Webhook extends _ConversationHistoryTranscriptToolCallWebhookDetails.Raw {
    type: 'webhook';
  }
  export type Client = Omit<_ConversationHistoryTranscriptToolCallClientDetails.Raw, 'type'> & {
    type: 'client';
  };
  export type Mcp = Omit<_ConversationHistoryTranscriptToolCallMcpDetails.Raw, 'type'> & {
    type: 'mcp';
  };
  export interface ApiIntegrationWebhook
    extends _ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutput.Raw {
    type: 'api_integration_webhook';
  }
}
