import * as core from '../../core';

export const DirectPublishingReadResponseModelDisplayMode = {
  Text: 'text',
  AudioOnly: 'audio-only',
  TextWithAudio: 'text-with-audio',
} as const;

export type DirectPublishingReadResponseModelDisplayMode =
  (typeof DirectPublishingReadResponseModelDisplayMode)[keyof typeof DirectPublishingReadResponseModelDisplayMode];

export const directPublishingReadResponseModelDisplayMode: core.serialization.Schema<
  any,
  DirectPublishingReadResponseModelDisplayMode
> = core.serialization.enum_(['text', 'audio-only', 'text-with-audio']);
