import * as core from '../../core';

export const MediaGenerationCreateResponseStatus = {
  Pending: 'pending',
} as const;

export type MediaGenerationCreateResponseStatus =
  (typeof MediaGenerationCreateResponseStatus)[keyof typeof MediaGenerationCreateResponseStatus];

export const mediaGenerationCreateResponseStatus: core.serialization.Schema<
  any,
  MediaGenerationCreateResponseStatus
> = core.serialization.stringLiteral('pending');
