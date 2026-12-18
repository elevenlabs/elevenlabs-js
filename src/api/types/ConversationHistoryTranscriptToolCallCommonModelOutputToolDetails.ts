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
  ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutput as _ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutput,
  conversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutput,
} from './ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutput';

export type ConversationHistoryTranscriptToolCallCommonModelOutputToolDetails =
  | ConversationHistoryTranscriptToolCallCommonModelOutputToolDetails.Webhook
  | ConversationHistoryTranscriptToolCallCommonModelOutputToolDetails.Client
  | ConversationHistoryTranscriptToolCallCommonModelOutputToolDetails.Mcp
  | ConversationHistoryTranscriptToolCallCommonModelOutputToolDetails.ApiIntegrationWebhook;

export namespace ConversationHistoryTranscriptToolCallCommonModelOutputToolDetails {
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
    extends _ConversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutput {
    type: 'api_integration_webhook';
  }
}

export const conversationHistoryTranscriptToolCallCommonModelOutputToolDetails: core.serialization.Schema<
  any,
  ConversationHistoryTranscriptToolCallCommonModelOutputToolDetails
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
      conversationHistoryTranscriptToolCallApiIntegrationWebhookDetailsOutput as unknown as core.serialization.ObjectSchema<
        any,
        any
      >,
  ),
});
export const conversationHistoryTranscriptToolCallCommonModelOutputToolDetailsResponse =
  conversationHistoryTranscriptToolCallCommonModelOutputToolDetails;
export const conversationHistoryTranscriptToolCallCommonModelOutputToolDetailsRequest =
  conversationHistoryTranscriptToolCallCommonModelOutputToolDetails;
