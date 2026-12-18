import * as core from '../../core';

export const SubtitlingPartialSubtitleMessageType = {
  PartialSubtitle: 'partial_subtitle',
} as const;

export type SubtitlingPartialSubtitleMessageType =
  (typeof SubtitlingPartialSubtitleMessageType)[keyof typeof SubtitlingPartialSubtitleMessageType];

export const subtitlingPartialSubtitleMessageType: core.serialization.Schema<
  any,
  SubtitlingPartialSubtitleMessageType
> = core.serialization.stringLiteral('partial_subtitle');
