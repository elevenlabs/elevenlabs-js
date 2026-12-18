import * as core from '../../core';

export interface ExotelOutboundCallResponse {
  success: boolean;
  message: string;
  conversationId?: string;
  /** Exotel CallSid for the originated call */
  callSid?: string;
}
/**
 * zurg schema for the ExotelOutboundCallResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const exotelOutboundCallResponse: core.serialization.Schema<
  any,
  ExotelOutboundCallResponse
> = core.serialization.object({
  success: core.serialization.boolean(),
  message: core.serialization.string(),
  conversationId: core.serialization.property(
    'conversation_id',
    core.serialization.string().optional(),
  ),
  callSid: core.serialization.string().optional(),
});
export const exotelOutboundCallResponseResponse = exotelOutboundCallResponse;
export const exotelOutboundCallResponseRequest = exotelOutboundCallResponse;
