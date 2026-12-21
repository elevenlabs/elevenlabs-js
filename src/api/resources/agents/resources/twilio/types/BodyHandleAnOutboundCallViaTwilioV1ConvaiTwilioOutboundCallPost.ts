import * as core from '../../../../../../core';
import {
  ConversationInitiationClientDataRequestInput,
  conversationInitiationClientDataRequestInput,
} from '../../../../../types/ConversationInitiationClientDataRequestInput';
import {
  TelephonyCallConfigInput,
  telephonyCallConfigInput,
} from '../../../../../types/TelephonyCallConfigInput';

export interface BodyHandleAnOutboundCallViaTwilioV1ConvaiTwilioOutboundCallPost {
  agentId: string;
  agentPhoneNumberId: string;
  toNumber: string;
  conversationInitiationClientData?: ConversationInitiationClientDataRequestInput;
  /** Whether let Twilio record the call. */
  callRecordingEnabled?: boolean;
  telephonyCallConfig?: TelephonyCallConfigInput;
}
/**
 * zurg schema for the BodyHandleAnOutboundCallViaTwilioV1ConvaiTwilioOutboundCallPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyHandleAnOutboundCallViaTwilioV1ConvaiTwilioOutboundCallPost: core.serialization.Schema<
  any,
  BodyHandleAnOutboundCallViaTwilioV1ConvaiTwilioOutboundCallPost
> = core.serialization.object({
  agentId: core.serialization.property('agent_id', core.serialization.string()),
  agentPhoneNumberId: core.serialization.property(
    'agent_phone_number_id',
    core.serialization.string(),
  ),
  toNumber: core.serialization.property('to_number', core.serialization.string()),
  conversationInitiationClientData: core.serialization.property(
    'conversation_initiation_client_data',
    core.serialization.lazy(() => conversationInitiationClientDataRequestInput).optional(),
  ),
  callRecordingEnabled: core.serialization.property(
    'call_recording_enabled',
    core.serialization.boolean().optional(),
  ),
  telephonyCallConfig: core.serialization.property(
    'telephony_call_config',
    core.serialization.lazy(() => telephonyCallConfigInput).optional(),
  ),
});
export const bodyHandleAnOutboundCallViaTwilioV1ConvaiTwilioOutboundCallPostResponse =
  bodyHandleAnOutboundCallViaTwilioV1ConvaiTwilioOutboundCallPost;
export const bodyHandleAnOutboundCallViaTwilioV1ConvaiTwilioOutboundCallPostRequest =
  bodyHandleAnOutboundCallViaTwilioV1ConvaiTwilioOutboundCallPost;
