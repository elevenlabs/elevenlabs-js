import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  bodyHandleAnOutboundCallViaExotelV1ConvaiExotelOutboundCallPostRequest,
  bodyHandleAnOutboundCallViaExotelV1ConvaiExotelOutboundCallPostResponse,
} from '../../../../../../api/resources/agents/resources/exotel/types/BodyHandleAnOutboundCallViaExotelV1ConvaiExotelOutboundCallPost';
import type { ConversationInitiationClientDataRequestInput } from '../../../../../types/ConversationInitiationClientDataRequestInput';
import type { TelephonyCallConfigInput } from '../../../../../types/TelephonyCallConfigInput';

export const BodyHandleAnOutboundCallViaExotelV1ConvaiExotelOutboundCallPost: core.serialization.Schema<
  BodyHandleAnOutboundCallViaExotelV1ConvaiExotelOutboundCallPost.Raw,
  ElevenLabs.agents.exotel.BodyHandleAnOutboundCallViaExotelV1ConvaiExotelOutboundCallPost
> = bodyHandleAnOutboundCallViaExotelV1ConvaiExotelOutboundCallPostResponse;

export declare namespace BodyHandleAnOutboundCallViaExotelV1ConvaiExotelOutboundCallPost {
  export interface Raw {
    agent_id: string;
    agent_phone_number_id: string;
    to_number: string;
    conversation_initiation_client_data?: ConversationInitiationClientDataRequestInput.Raw | null;
    telephony_call_config?: TelephonyCallConfigInput.Raw | null;
  }
}
