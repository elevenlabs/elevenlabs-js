import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { conversationHistoryTwilioPhoneCallModelType } from '../../api/types/ConversationHistoryTwilioPhoneCallModelType';

export const ConversationHistoryTwilioPhoneCallModelType: core.serialization.Schema<
  ConversationHistoryTwilioPhoneCallModelType.Raw,
  ElevenLabs.ConversationHistoryTwilioPhoneCallModelType
> = conversationHistoryTwilioPhoneCallModelType;

export declare namespace ConversationHistoryTwilioPhoneCallModelType {
  export type Raw = 'twilio';
}
