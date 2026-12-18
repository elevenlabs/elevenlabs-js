import * as core from '../../core';

export const InlineVideoReferenceType = {
  InlineBase64: 'inline_base64',
} as const;

export type InlineVideoReferenceType =
  (typeof InlineVideoReferenceType)[keyof typeof InlineVideoReferenceType];

export const inlineVideoReferenceType: core.serialization.Schema<any, InlineVideoReferenceType> =
  core.serialization.stringLiteral('inline_base64');
