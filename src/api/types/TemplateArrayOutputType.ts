import * as core from '../../core';

export const TemplateArrayOutputType = {
  Array: 'array',
} as const;

export type TemplateArrayOutputType =
  (typeof TemplateArrayOutputType)[keyof typeof TemplateArrayOutputType];

export const templateArrayOutputType: core.serialization.Schema<any, TemplateArrayOutputType> =
  core.serialization.stringLiteral('array');
