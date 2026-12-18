import * as core from '../../../../core';

export const CreateLipsyncRequestModelId = {
  ElevenLipsyncV1: 'eleven_lipsync_v1',
} as const;

export type CreateLipsyncRequestModelId =
  (typeof CreateLipsyncRequestModelId)[keyof typeof CreateLipsyncRequestModelId];

export const createLipsyncRequestModelId: core.serialization.Schema<
  any,
  CreateLipsyncRequestModelId
> = core.serialization.stringLiteral('eleven_lipsync_v1');
