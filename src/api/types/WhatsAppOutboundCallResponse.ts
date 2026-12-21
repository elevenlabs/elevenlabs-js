import * as core from '../../core';

export interface WhatsAppOutboundCallResponse {
  success: boolean;
  message: string;
  conversationId?: string;
}
/**
 * zurg schema for the WhatsAppOutboundCallResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const whatsAppOutboundCallResponse: core.serialization.Schema<
  any,
  WhatsAppOutboundCallResponse
> = core.serialization.object({
  success: core.serialization.boolean(),
  message: core.serialization.string(),
  conversationId: core.serialization.property(
    'conversation_id',
    core.serialization.string().optional(),
  ),
});
export const whatsAppOutboundCallResponseResponse = whatsAppOutboundCallResponse;
export const whatsAppOutboundCallResponseRequest = whatsAppOutboundCallResponse;
