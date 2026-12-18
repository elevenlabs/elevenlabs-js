import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { partialTranscriptWordsItemType } from '../../api/types/PartialTranscriptWordsItemType';

export const PartialTranscriptWordsItemType: core.serialization.Schema<
  PartialTranscriptWordsItemType.Raw,
  ElevenLabs.PartialTranscriptWordsItemType
> = partialTranscriptWordsItemType;

export declare namespace PartialTranscriptWordsItemType {
  export type Raw = 'word' | 'spacing' | 'audio_event';
}
