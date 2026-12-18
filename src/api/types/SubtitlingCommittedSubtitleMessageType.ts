import * as core from '../../core';

export const SubtitlingCommittedSubtitleMessageType = {
  CommittedSubtitle: 'committed_subtitle',
} as const;

export type SubtitlingCommittedSubtitleMessageType =
  (typeof SubtitlingCommittedSubtitleMessageType)[keyof typeof SubtitlingCommittedSubtitleMessageType];

export const subtitlingCommittedSubtitleMessageType: core.serialization.Schema<
  any,
  SubtitlingCommittedSubtitleMessageType
> = core.serialization.stringLiteral('committed_subtitle');
