import * as core from '../../core';

export const ElevenMultilingualV2RequestModelId = {
  ElevenMultilingualV2: 'eleven_multilingual_v2',
} as const;

export type ElevenMultilingualV2RequestModelId =
  (typeof ElevenMultilingualV2RequestModelId)[keyof typeof ElevenMultilingualV2RequestModelId];

export const elevenMultilingualV2RequestModelId: core.serialization.Schema<
  any,
  ElevenMultilingualV2RequestModelId
> = core.serialization.stringLiteral('eleven_multilingual_v2');
