import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  bodyRegisterATwilioCallAndReturnTwiMlV1ConvaiTwilioRegisterCallPostRequest,
  bodyRegisterATwilioCallAndReturnTwiMlV1ConvaiTwilioRegisterCallPostResponse,
} from '../../../../../../api/resources/agents/resources/twilio/types/BodyRegisterATwilioCallAndReturnTwiMlV1ConvaiTwilioRegisterCallPost';
import type { ConversationInitiationClientDataRequestInput } from '../../../../../types/ConversationInitiationClientDataRequestInput';
import type { TelephonyDirection } from '../../../../../types/TelephonyDirection';

export const BodyRegisterATwilioCallAndReturnTwiMlV1ConvaiTwilioRegisterCallPost: core.serialization.Schema<
  BodyRegisterATwilioCallAndReturnTwiMlV1ConvaiTwilioRegisterCallPost.Raw,
  ElevenLabs.agents.twilio.BodyRegisterATwilioCallAndReturnTwiMlV1ConvaiTwilioRegisterCallPost
> = bodyRegisterATwilioCallAndReturnTwiMlV1ConvaiTwilioRegisterCallPostResponse;

export declare namespace BodyRegisterATwilioCallAndReturnTwiMlV1ConvaiTwilioRegisterCallPost {
  export interface Raw {
    agent_id: string;
    from_number: string;
    to_number: string;
    direction?: TelephonyDirection.Raw | null;
    conversation_initiation_client_data?: ConversationInitiationClientDataRequestInput.Raw | null;
  }
}
