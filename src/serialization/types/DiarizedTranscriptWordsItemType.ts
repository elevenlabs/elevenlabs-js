import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { diarizedTranscriptWordsItemType } from '../../api/types/DiarizedTranscriptWordsItemType';

export const DiarizedTranscriptWordsItemType: core.serialization.Schema<
  DiarizedTranscriptWordsItemType.Raw,
  ElevenLabs.DiarizedTranscriptWordsItemType
> = diarizedTranscriptWordsItemType;

export declare namespace DiarizedTranscriptWordsItemType {
  export type Raw = 'word' | 'spacing' | 'audio_event';
}
