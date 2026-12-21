import * as core from '../../core';

export const MediaGenerationInProgressResponseStatus = {
  Pending: 'pending',
  Generating: 'generating',
} as const;

export type MediaGenerationInProgressResponseStatus =
  (typeof MediaGenerationInProgressResponseStatus)[keyof typeof MediaGenerationInProgressResponseStatus];

export const mediaGenerationInProgressResponseStatus: core.serialization.Schema<
  any,
  MediaGenerationInProgressResponseStatus
> = core.serialization.enum_(['pending', 'generating']);
