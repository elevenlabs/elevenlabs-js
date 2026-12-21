import * as core from '../../core';

export const MediaGenerationCompletedResponseStatus = {
  Completed: 'completed',
} as const;

export type MediaGenerationCompletedResponseStatus =
  (typeof MediaGenerationCompletedResponseStatus)[keyof typeof MediaGenerationCompletedResponseStatus];

export const mediaGenerationCompletedResponseStatus: core.serialization.Schema<
  any,
  MediaGenerationCompletedResponseStatus
> = core.serialization.stringLiteral('completed');
