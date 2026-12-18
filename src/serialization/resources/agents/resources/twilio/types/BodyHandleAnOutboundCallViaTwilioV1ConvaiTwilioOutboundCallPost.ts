import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  bodyHandleAnOutboundCallViaTwilioV1ConvaiTwilioOutboundCallPostRequest,
  bodyHandleAnOutboundCallViaTwilioV1ConvaiTwilioOutboundCallPostResponse,
} from '../../../../../../api/resources/agents/resources/twilio/types/BodyHandleAnOutboundCallViaTwilioV1ConvaiTwilioOutboundCallPost';
import type { ConversationInitiationClientDataRequestInput } from '../../../../../types/ConversationInitiationClientDataRequestInput';
import type { TelephonyCallConfigInput } from '../../../../../types/TelephonyCallConfigInput';

export const BodyHandleAnOutboundCallViaTwilioV1ConvaiTwilioOutboundCallPost: core.serialization.Schema<
  BodyHandleAnOutboundCallViaTwilioV1ConvaiTwilioOutboundCallPost.Raw,
  ElevenLabs.agents.twilio.BodyHandleAnOutboundCallViaTwilioV1ConvaiTwilioOutboundCallPost
> = bodyHandleAnOutboundCallViaTwilioV1ConvaiTwilioOutboundCallPostResponse;

export declare namespace BodyHandleAnOutboundCallViaTwilioV1ConvaiTwilioOutboundCallPost {
  export interface Raw {
    agent_id: string;
    agent_phone_number_id: string;
    to_number: string;
    conversation_initiation_client_data?: ConversationInitiationClientDataRequestInput.Raw | null;
    call_recording_enabled?: boolean | null;
    telephony_call_config?: TelephonyCallConfigInput.Raw | null;
  }
}
