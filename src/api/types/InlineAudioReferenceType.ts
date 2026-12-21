import * as core from '../../core';

export const InlineAudioReferenceType = {
  InlineBase64: 'inline_base64',
} as const;

export type InlineAudioReferenceType =
  (typeof InlineAudioReferenceType)[keyof typeof InlineAudioReferenceType];

export const inlineAudioReferenceType: core.serialization.Schema<any, InlineAudioReferenceType> =
  core.serialization.stringLiteral('inline_base64');
