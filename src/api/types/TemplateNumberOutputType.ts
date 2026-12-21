import * as core from '../../core';

export const TemplateNumberOutputType = {
  Number: 'number',
} as const;

export type TemplateNumberOutputType =
  (typeof TemplateNumberOutputType)[keyof typeof TemplateNumberOutputType];

export const templateNumberOutputType: core.serialization.Schema<any, TemplateNumberOutputType> =
  core.serialization.stringLiteral('number');
