import * as core from '../../core';

export const InlineVideoReferenceMimeType = {
  VideoMp4: 'video/mp4',
  VideoQuicktime: 'video/quicktime',
  VideoWebm: 'video/webm',
} as const;

export type InlineVideoReferenceMimeType =
  (typeof InlineVideoReferenceMimeType)[keyof typeof InlineVideoReferenceMimeType];

export const inlineVideoReferenceMimeType: core.serialization.Schema<
  any,
  InlineVideoReferenceMimeType
> = core.serialization.enum_(['video/mp4', 'video/quicktime', 'video/webm']);
