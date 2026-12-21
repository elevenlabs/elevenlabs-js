import * as core from '../../core';

export const ChatSourceMedium = {
  Audio: 'audio',
  Dtmf: 'dtmf',
  Text: 'text',
  Image: 'image',
  File: 'file',
} as const;

export type ChatSourceMedium = (typeof ChatSourceMedium)[keyof typeof ChatSourceMedium];

export const chatSourceMedium: core.serialization.Schema<any, ChatSourceMedium> =
  core.serialization.enum_(['audio', 'dtmf', 'text', 'image', 'file']);
