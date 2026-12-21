import * as core from '../../core';

export const InlineBase64ReferenceType = {
  InlineBase64: 'inline_base64',
} as const;

export type InlineBase64ReferenceType =
  (typeof InlineBase64ReferenceType)[keyof typeof InlineBase64ReferenceType];

export const inlineBase64ReferenceType: core.serialization.Schema<any, InlineBase64ReferenceType> =
  core.serialization.stringLiteral('inline_base64');
