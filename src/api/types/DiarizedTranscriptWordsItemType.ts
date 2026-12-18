import * as core from '../../core';

export const DiarizedTranscriptWordsItemType = {
  Word: 'word',
  Spacing: 'spacing',
  AudioEvent: 'audio_event',
} as const;

export type DiarizedTranscriptWordsItemType =
  (typeof DiarizedTranscriptWordsItemType)[keyof typeof DiarizedTranscriptWordsItemType];

export const diarizedTranscriptWordsItemType: core.serialization.Schema<
  any,
  DiarizedTranscriptWordsItemType
> = core.serialization.enum_(['word', 'spacing', 'audio_event']);
