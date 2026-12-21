import * as core from '../../core';

export const PartialTranscriptWordsItemType = {
  Word: 'word',
  Spacing: 'spacing',
  AudioEvent: 'audio_event',
} as const;

export type PartialTranscriptWordsItemType =
  (typeof PartialTranscriptWordsItemType)[keyof typeof PartialTranscriptWordsItemType];

export const partialTranscriptWordsItemType: core.serialization.Schema<
  any,
  PartialTranscriptWordsItemType
> = core.serialization.enum_(['word', 'spacing', 'audio_event']);
