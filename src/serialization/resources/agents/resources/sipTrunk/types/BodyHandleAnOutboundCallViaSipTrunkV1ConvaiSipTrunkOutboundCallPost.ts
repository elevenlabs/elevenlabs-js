import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  bodyHandleAnOutboundCallViaSipTrunkV1ConvaiSipTrunkOutboundCallPostRequest,
  bodyHandleAnOutboundCallViaSipTrunkV1ConvaiSipTrunkOutboundCallPostResponse,
} from '../../../../../../api/resources/agents/resources/sipTrunk/types/BodyHandleAnOutboundCallViaSipTrunkV1ConvaiSipTrunkOutboundCallPost';
import type { ConversationInitiationClientDataRequestInput } from '../../../../../types/ConversationInitiationClientDataRequestInput';
import type { TelephonyCallConfigInput } from '../../../../../types/TelephonyCallConfigInput';

export const BodyHandleAnOutboundCallViaSipTrunkV1ConvaiSipTrunkOutboundCallPost: core.serialization.Schema<
  BodyHandleAnOutboundCallViaSipTrunkV1ConvaiSipTrunkOutboundCallPost.Raw,
  ElevenLabs.agents.sipTrunk.BodyHandleAnOutboundCallViaSipTrunkV1ConvaiSipTrunkOutboundCallPost
> = bodyHandleAnOutboundCallViaSipTrunkV1ConvaiSipTrunkOutboundCallPostResponse;

export declare namespace BodyHandleAnOutboundCallViaSipTrunkV1ConvaiSipTrunkOutboundCallPost {
  export interface Raw {
    agent_id: string;
    agent_phone_number_id: string;
    to_number: string;
    conversation_initiation_client_data?: ConversationInitiationClientDataRequestInput.Raw | null;
    telephony_call_config?: TelephonyCallConfigInput.Raw | null;
    async?: boolean | null;
  }
}
