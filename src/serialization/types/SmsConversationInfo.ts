import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  smsConversationInfoRequest,
  smsConversationInfoResponse,
} from '../../api/types/SmsConversationInfo';
import type { SmsConversationInfoDirection } from './SmsConversationInfoDirection';

export const SmsConversationInfo: core.serialization.Schema<
  SmsConversationInfo.Raw,
  ElevenLabs.SmsConversationInfo
> = smsConversationInfoResponse;

export declare namespace SmsConversationInfo {
  export interface Raw {
    direction: SmsConversationInfoDirection.Raw;
    phone_number_id?: string | null;
    sms_user_phone_number: string;
    agent_phone_number?: string | null;
  }
}
