import * as core from '../../core';
import {
  ConversationHistoryTranscriptToolCallWebhookDetails as _ConversationHistoryTranscriptToolCallWebhookDetails,
  conversationHistoryTranscriptToolCallWebhookDetails,
} from './ConversationHistoryTranscriptToolCallWebhookDetails';
import {
  ConversationHistoryTranscriptToolCallClientDetails as _ConversationHistoryTranscriptToolCallClientDetails,
  conversationHistoryTranscriptToolCallClientDetails,
} from './ConversationHistoryTranscriptToolCallClientDetails';
import {
  ConversationHistoryTranscriptToolCallMcpDetails as _ConversationHistoryTranscriptToolCallMcpDetails,
  conversationHistoryTranscriptToolCallMcpDetails,
} from './ConversationHistoryTranscriptToolCallMcpDetails';
import {
  ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsInput as _ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsInput,
  conversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsInput,
} from './ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsInput';

export type ConversationHistoryTranscriptToolCallCommonModelInputToolDetails =
  | ConversationHistoryTranscriptToolCallCommonModelInputToolDetails.Webhook
  | ConversationHistoryTranscriptToolCallCommonModelInputToolDetails.Client
  | ConversationHistoryTranscriptToolCallCommonModelInputToolDetails.Mcp
  | ConversationHistoryTranscriptToolCallCommonModelInputToolDetails.ApiIntegrationWebhook;

export namespace ConversationHistoryTranscriptToolCallCommonModelInputToolDetails {
  export interface Webhook extends _ConversationHistoryTranscriptToolCallWebhookDetails {
    type: 'webhook';
  }
  export interface Client extends _ConversationHistoryTranscriptToolCallClientDetails {
    type: 'client';
  }
  export interface Mcp extends _ConversationHistoryTranscriptToolCallMcpDetails {
    type: 'mcp';
  }
  export interface ApiIntegrationWebhook
    extends _ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsInput {
    type: 'api_integration_webhook';
  }
}

export const conversationHistoryTranscriptToolCallCommonModelInputToolDetails: core.serialization.Schema<
  any,
  ConversationHistoryTranscriptToolCallCommonModelInputToolDetails
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  webhook: core.serialization.lazyObject(
    () =>
      conversationHistoryTranscriptToolCallWebhookDetails as unknown as core.serialization.ObjectSchema<
        any,
        any
      >,
  ),
  client: core.serialization.lazyObject(
    () =>
      conversationHistoryTranscriptToolCallClientDetails as unknown as core.serialization.ObjectSchema<
        any,
        any
      >,
  ),
  mcp: core.serialization.lazyObject(
    () =>
      conversationHistoryTranscriptToolCallMcpDetails as unknown as core.serialization.ObjectSchema<
        any,
        any
      >,
  ),
  api_integration_webhook: core.serialization.lazyObject(
    () =>
      conversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsInput as unknown as core.serialization.ObjectSchema<
        any,
        any
      >,
  ),
});
export const conversationHistoryTranscriptToolCallCommonModelInputToolDetailsResponse =
  conversationHistoryTranscriptToolCallCommonModelInputToolDetails;
export const conversationHistoryTranscriptToolCallCommonModelInputToolDetailsRequest =
  conversationHistoryTranscriptToolCallCommonModelInputToolDetails;
