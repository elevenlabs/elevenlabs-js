import * as core from '../../core';

export const UserMessageType = {
  UserMessage: 'user_message',
} as const;

export type UserMessageType = (typeof UserMessageType)[keyof typeof UserMessageType];

export const userMessageType: core.serialization.Schema<any, UserMessageType> =
  core.serialization.stringLiteral('user_message');
