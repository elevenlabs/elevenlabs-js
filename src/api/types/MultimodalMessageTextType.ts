import * as core from '../../core';

export const MultimodalMessageTextType = {
  UserMessage: 'user_message',
} as const;

export type MultimodalMessageTextType =
  (typeof MultimodalMessageTextType)[keyof typeof MultimodalMessageTextType];

export const multimodalMessageTextType: core.serialization.Schema<any, MultimodalMessageTextType> =
  core.serialization.stringLiteral('user_message');
