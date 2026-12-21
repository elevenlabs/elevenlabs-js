import * as core from '../../core';

export const ConversationHistorySipTrunkingPhoneCallModelType = {
  SipTrunking: 'sip_trunking',
} as const;

export type ConversationHistorySipTrunkingPhoneCallModelType =
  (typeof ConversationHistorySipTrunkingPhoneCallModelType)[keyof typeof ConversationHistorySipTrunkingPhoneCallModelType];

export const conversationHistorySipTrunkingPhoneCallModelType: core.serialization.Schema<
  any,
  ConversationHistorySipTrunkingPhoneCallModelType
> = core.serialization.stringLiteral('sip_trunking');
