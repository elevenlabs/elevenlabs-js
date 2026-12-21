import * as core from '../../core';

export const UsageChannel = {
  Phone: 'phone',
  WebVoice: 'web_voice',
  HumanFirst: 'human_first',
  ChatMessage: 'chat_message',
} as const;

export type UsageChannel = (typeof UsageChannel)[keyof typeof UsageChannel];

export const usageChannel: core.serialization.Schema<any, UsageChannel> = core.serialization.enum_([
  'phone',
  'web_voice',
  'human_first',
  'chat_message',
]);
