import * as core from '../../core';

export const ConversationHistoryTwilioPhoneCallModelType = {
  Twilio: 'twilio',
} as const;

export type ConversationHistoryTwilioPhoneCallModelType =
  (typeof ConversationHistoryTwilioPhoneCallModelType)[keyof typeof ConversationHistoryTwilioPhoneCallModelType];

export const conversationHistoryTwilioPhoneCallModelType: core.serialization.Schema<
  any,
  ConversationHistoryTwilioPhoneCallModelType
> = core.serialization.stringLiteral('twilio');
