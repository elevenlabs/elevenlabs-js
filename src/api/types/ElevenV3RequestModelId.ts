import * as core from '../../core';

export const ElevenV3RequestModelId = {
  ElevenV3: 'eleven_v3',
} as const;

export type ElevenV3RequestModelId =
  (typeof ElevenV3RequestModelId)[keyof typeof ElevenV3RequestModelId];

export const elevenV3RequestModelId: core.serialization.Schema<any, ElevenV3RequestModelId> =
  core.serialization.stringLiteral('eleven_v3');
