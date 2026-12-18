import * as core from '../../core';

export interface TwilioOutboundCallResponse {
  success: boolean;
  message: string;
  conversationId?: string;
  callSid?: string;
}
/**
 * zurg schema for the TwilioOutboundCallResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const twilioOutboundCallResponse: core.serialization.Schema<
  any,
  TwilioOutboundCallResponse
> = core.serialization.object({
  success: core.serialization.boolean(),
  message: core.serialization.string(),
  conversationId: core.serialization.property(
    'conversation_id',
    core.serialization.string().optional(),
  ),
  callSid: core.serialization.string().optional(),
});
export const twilioOutboundCallResponseResponse = twilioOutboundCallResponse;
export const twilioOutboundCallResponseRequest = twilioOutboundCallResponse;
