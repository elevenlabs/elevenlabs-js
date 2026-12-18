import * as core from '../../core';

export const TemplateVideoOutputType = {
  Video: 'video',
} as const;

export type TemplateVideoOutputType =
  (typeof TemplateVideoOutputType)[keyof typeof TemplateVideoOutputType];

export const templateVideoOutputType: core.serialization.Schema<any, TemplateVideoOutputType> =
  core.serialization.stringLiteral('video');
