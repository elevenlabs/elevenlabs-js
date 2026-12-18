import * as core from '../../core';

export const TemplateBooleanOutputType = {
  Boolean: 'boolean',
} as const;

export type TemplateBooleanOutputType =
  (typeof TemplateBooleanOutputType)[keyof typeof TemplateBooleanOutputType];

export const templateBooleanOutputType: core.serialization.Schema<any, TemplateBooleanOutputType> =
  core.serialization.stringLiteral('boolean');
