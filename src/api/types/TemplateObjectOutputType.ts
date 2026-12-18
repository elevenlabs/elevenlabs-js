import * as core from '../../core';

export const TemplateObjectOutputType = {
  Object: 'object',
} as const;

export type TemplateObjectOutputType =
  (typeof TemplateObjectOutputType)[keyof typeof TemplateObjectOutputType];

export const templateObjectOutputType: core.serialization.Schema<any, TemplateObjectOutputType> =
  core.serialization.stringLiteral('object');
