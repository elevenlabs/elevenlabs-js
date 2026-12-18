import * as core from '../../core';

export const UserMessageInputItemType = {
  UserMessage: 'user_message',
} as const;

export type UserMessageInputItemType =
  (typeof UserMessageInputItemType)[keyof typeof UserMessageInputItemType];

export const userMessageInputItemType: core.serialization.Schema<any, UserMessageInputItemType> =
  core.serialization.stringLiteral('user_message');
