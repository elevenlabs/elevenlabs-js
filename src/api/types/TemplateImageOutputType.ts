import * as core from '../../core';

export const TemplateImageOutputType = {
  Image: 'image',
} as const;

export type TemplateImageOutputType =
  (typeof TemplateImageOutputType)[keyof typeof TemplateImageOutputType];

export const templateImageOutputType: core.serialization.Schema<any, TemplateImageOutputType> =
  core.serialization.stringLiteral('image');
