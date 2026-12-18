import * as core from '../../core';

export const VeoImageReferenceRole = {
  Subject: 'subject',
  Style: 'style',
} as const;

export type VeoImageReferenceRole =
  (typeof VeoImageReferenceRole)[keyof typeof VeoImageReferenceRole];

export const veoImageReferenceRole: core.serialization.Schema<any, VeoImageReferenceRole> =
  core.serialization.enum_(['subject', 'style']);
