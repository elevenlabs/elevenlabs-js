import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { smsConversationInfoDirection } from '../../api/types/SmsConversationInfoDirection';

export const SmsConversationInfoDirection: core.serialization.Schema<
  SmsConversationInfoDirection.Raw,
  ElevenLabs.SmsConversationInfoDirection
> = smsConversationInfoDirection;

export declare namespace SmsConversationInfoDirection {
  export type Raw = 'inbound' | 'outbound';
}
