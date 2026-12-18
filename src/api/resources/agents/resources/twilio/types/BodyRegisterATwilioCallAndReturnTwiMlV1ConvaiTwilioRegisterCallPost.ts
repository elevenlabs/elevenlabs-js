import * as core from '../../../../../../core';
import { TelephonyDirection, telephonyDirection } from '../../../../../types/TelephonyDirection';
import {
  ConversationInitiationClientDataRequestInput,
  conversationInitiationClientDataRequestInput,
} from '../../../../../types/ConversationInitiationClientDataRequestInput';

export interface BodyRegisterATwilioCallAndReturnTwiMlV1ConvaiTwilioRegisterCallPost {
  agentId: string;
  fromNumber: string;
  toNumber: string;
  direction?: TelephonyDirection;
  conversationInitiationClientData?: ConversationInitiationClientDataRequestInput;
}
/**
 * zurg schema for the BodyRegisterATwilioCallAndReturnTwiMlV1ConvaiTwilioRegisterCallPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyRegisterATwilioCallAndReturnTwiMlV1ConvaiTwilioRegisterCallPost: core.serialization.Schema<
  any,
  BodyRegisterATwilioCallAndReturnTwiMlV1ConvaiTwilioRegisterCallPost
> = core.serialization.object({
  agentId: core.serialization.property('agent_id', core.serialization.string()),
  fromNumber: core.serialization.property('from_number', core.serialization.string()),
  toNumber: core.serialization.property('to_number', core.serialization.string()),
  direction: core.serialization.lazy(() => telephonyDirection).optional(),
  conversationInitiationClientData: core.serialization.property(
    'conversation_initiation_client_data',
    core.serialization.lazy(() => conversationInitiationClientDataRequestInput).optional(),
  ),
});
export const bodyRegisterATwilioCallAndReturnTwiMlV1ConvaiTwilioRegisterCallPostResponse =
  bodyRegisterATwilioCallAndReturnTwiMlV1ConvaiTwilioRegisterCallPost;
export const bodyRegisterATwilioCallAndReturnTwiMlV1ConvaiTwilioRegisterCallPostRequest =
  bodyRegisterATwilioCallAndReturnTwiMlV1ConvaiTwilioRegisterCallPost;
