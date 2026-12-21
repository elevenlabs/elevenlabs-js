import * as core from '../../core';

export const InlineImageReferenceType = {
  InlineBase64: 'inline_base64',
} as const;

export type InlineImageReferenceType =
  (typeof InlineImageReferenceType)[keyof typeof InlineImageReferenceType];

export const inlineImageReferenceType: core.serialization.Schema<any, InlineImageReferenceType> =
  core.serialization.stringLiteral('inline_base64');
