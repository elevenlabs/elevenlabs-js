import * as core from '../../core';
import {
  SmsConversationInfoDirection,
  smsConversationInfoDirection,
} from './SmsConversationInfoDirection';

export interface SmsConversationInfo {
  direction: SmsConversationInfoDirection;
  phoneNumberId?: string;
  smsUserPhoneNumber: string;
  agentPhoneNumber?: string;
}
/**
 * zurg schema for the SmsConversationInfo model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const smsConversationInfo: core.serialization.Schema<any, SmsConversationInfo> =
  core.serialization.object({
    direction: core.serialization.lazy(() => smsConversationInfoDirection),
    phoneNumberId: core.serialization.property(
      'phone_number_id',
      core.serialization.string().optional(),
    ),
    smsUserPhoneNumber: core.serialization.property(
      'sms_user_phone_number',
      core.serialization.string(),
    ),
    agentPhoneNumber: core.serialization.property(
      'agent_phone_number',
      core.serialization.string().optional(),
    ),
  });
export const smsConversationInfoResponse = smsConversationInfo;
export const smsConversationInfoRequest = smsConversationInfo;
