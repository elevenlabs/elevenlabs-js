import * as core from '../../core';

export const TemplateAudioOutputType = {
  Audio: 'audio',
} as const;

export type TemplateAudioOutputType =
  (typeof TemplateAudioOutputType)[keyof typeof TemplateAudioOutputType];

export const templateAudioOutputType: core.serialization.Schema<any, TemplateAudioOutputType> =
  core.serialization.stringLiteral('audio');
