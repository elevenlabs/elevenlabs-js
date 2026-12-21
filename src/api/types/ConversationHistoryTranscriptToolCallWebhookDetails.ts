import * as core from '../../core';
import {
  ConversationHistoryTranscriptToolCallWebhookDetailsType,
  conversationHistoryTranscriptToolCallWebhookDetailsType,
} from './ConversationHistoryTranscriptToolCallWebhookDetailsType';

export interface ConversationHistoryTranscriptToolCallWebhookDetails {
  type?: 'webhook';
  method: string;
  url: string;
  headers?: Record<string, string>;
  pathParams?: Record<string, string>;
  queryParams?: Record<string, string>;
  body?: string;
}
/**
 * zurg schema for the ConversationHistoryTranscriptToolCallWebhookDetails model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationHistoryTranscriptToolCallWebhookDetails: core.serialization.Schema<
  any,
  ConversationHistoryTranscriptToolCallWebhookDetails
> = core.serialization.object({
  type: core.serialization
    .lazy(() => conversationHistoryTranscriptToolCallWebhookDetailsType)
    .optional(),
  method: core.serialization.string(),
  url: core.serialization.string(),
  headers: core.serialization
    .record(core.serialization.string(), core.serialization.string())
    .optional(),
  pathParams: core.serialization.property(
    'path_params',
    core.serialization.record(core.serialization.string(), core.serialization.string()).optional(),
  ),
  queryParams: core.serialization.property(
    'query_params',
    core.serialization.record(core.serialization.string(), core.serialization.string()).optional(),
  ),
  body: core.serialization.string().optional(),
}) as unknown as core.serialization.Schema<
  any,
  ConversationHistoryTranscriptToolCallWebhookDetails
>;
export const conversationHistoryTranscriptToolCallWebhookDetailsResponse =
  conversationHistoryTranscriptToolCallWebhookDetails;
export const conversationHistoryTranscriptToolCallWebhookDetailsRequest =
  conversationHistoryTranscriptToolCallWebhookDetails;
