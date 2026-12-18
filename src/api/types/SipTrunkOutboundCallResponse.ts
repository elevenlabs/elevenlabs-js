import * as core from '../../core';

export interface SipTrunkOutboundCallResponse {
  success: boolean;
  message: string;
  conversationId?: string;
  sipCallId?: string;
}
/**
 * zurg schema for the SipTrunkOutboundCallResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const sipTrunkOutboundCallResponse: core.serialization.Schema<
  any,
  SipTrunkOutboundCallResponse
> = core.serialization.object({
  success: core.serialization.boolean(),
  message: core.serialization.string(),
  conversationId: core.serialization.property(
    'conversation_id',
    core.serialization.string().optional(),
  ),
  sipCallId: core.serialization.property('sip_call_id', core.serialization.string().optional()),
});
export const sipTrunkOutboundCallResponseResponse = sipTrunkOutboundCallResponse;
export const sipTrunkOutboundCallResponseRequest = sipTrunkOutboundCallResponse;
