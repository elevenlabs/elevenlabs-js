import * as core from '../../core';

export const TemplateIntegerOutputType = {
  Integer: 'integer',
} as const;

export type TemplateIntegerOutputType =
  (typeof TemplateIntegerOutputType)[keyof typeof TemplateIntegerOutputType];

export const templateIntegerOutputType: core.serialization.Schema<any, TemplateIntegerOutputType> =
  core.serialization.stringLiteral('integer');
