import * as core from '../../core';

export const UserMessageSourceMedium = {
  Audio: 'audio',
  Dtmf: 'dtmf',
  Text: 'text',
  Image: 'image',
  File: 'file',
} as const;

export type UserMessageSourceMedium =
  (typeof UserMessageSourceMedium)[keyof typeof UserMessageSourceMedium];

export const userMessageSourceMedium: core.serialization.Schema<any, UserMessageSourceMedium> =
  core.serialization.enum_(['audio', 'dtmf', 'text', 'image', 'file']);
