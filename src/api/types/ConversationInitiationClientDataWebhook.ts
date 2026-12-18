import * as core from '../../core';
import {
  ConversationInitiationClientDataWebhookRequestHeadersValue,
  conversationInitiationClientDataWebhookRequestHeadersValue,
} from './ConversationInitiationClientDataWebhookRequestHeadersValue';

export interface ConversationInitiationClientDataWebhook {
  /** The URL to send the webhook to */
  url: string;
  /** The headers to send with the webhook request */
  requestHeaders: Record<string, ConversationInitiationClientDataWebhookRequestHeadersValue>;
}
/**
 * zurg schema for the ConversationInitiationClientDataWebhook model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationInitiationClientDataWebhook: core.serialization.Schema<
  any,
  ConversationInitiationClientDataWebhook
> = core.serialization.object({
  url: core.serialization.string(),
  requestHeaders: core.serialization.property(
    'request_headers',
    core.serialization.record(
      core.serialization.string(),
      core.serialization.lazy(() => conversationInitiationClientDataWebhookRequestHeadersValue),
    ),
  ),
});
export const conversationInitiationClientDataWebhookResponse =
  conversationInitiationClientDataWebhook;
export const conversationInitiationClientDataWebhookRequest =
  conversationInitiationClientDataWebhook;
