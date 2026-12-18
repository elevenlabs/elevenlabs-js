import * as core from '../../core';

export const MediaGenerationFailedResponseStatus = {
  Failed: 'failed',
} as const;

export type MediaGenerationFailedResponseStatus =
  (typeof MediaGenerationFailedResponseStatus)[keyof typeof MediaGenerationFailedResponseStatus];

export const mediaGenerationFailedResponseStatus: core.serialization.Schema<
  any,
  MediaGenerationFailedResponseStatus
> = core.serialization.stringLiteral('failed');
