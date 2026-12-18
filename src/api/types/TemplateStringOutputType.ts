import * as core from '../../core';

export const TemplateStringOutputType = {
  String: 'string',
} as const;

export type TemplateStringOutputType =
  (typeof TemplateStringOutputType)[keyof typeof TemplateStringOutputType];

export const templateStringOutputType: core.serialization.Schema<any, TemplateStringOutputType> =
  core.serialization.stringLiteral('string');
