import * as core from '../../../../../../core';

export interface UpdateWhatsAppAccountRequest {
  assignedAgentId?: string;
  enableMessaging?: boolean;
  enableAudioMessageResponse?: boolean;
  enableTypingIndicator?: boolean;
}
/**
 * zurg schema for the UpdateWhatsAppAccountRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const updateWhatsAppAccountRequest: core.serialization.Schema<
  any,
  UpdateWhatsAppAccountRequest
> = core.serialization.object({
  assignedAgentId: core.serialization.property(
    'assigned_agent_id',
    core.serialization.string().optional(),
  ),
  enableMessaging: core.serialization.property(
    'enable_messaging',
    core.serialization.boolean().optional(),
  ),
  enableAudioMessageResponse: core.serialization.property(
    'enable_audio_message_response',
    core.serialization.boolean().optional(),
  ),
  enableTypingIndicator: core.serialization.property(
    'enable_typing_indicator',
    core.serialization.boolean().optional(),
  ),
});
export const updateWhatsAppAccountRequestResponse = updateWhatsAppAccountRequest;
export const updateWhatsAppAccountRequestRequest = updateWhatsAppAccountRequest;
