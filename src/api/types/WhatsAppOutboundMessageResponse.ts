import * as core from '../../core';

export interface WhatsAppOutboundMessageResponse {
  conversationId: string;
}
/**
 * zurg schema for the WhatsAppOutboundMessageResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const whatsAppOutboundMessageResponse: core.serialization.Schema<
  any,
  WhatsAppOutboundMessageResponse
> = core.serialization.object({
  conversationId: core.serialization.property('conversation_id', core.serialization.string()),
});
export const whatsAppOutboundMessageResponseResponse = whatsAppOutboundMessageResponse;
export const whatsAppOutboundMessageResponseRequest = whatsAppOutboundMessageResponse;
