import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  diarizedTranscriptWordsItemCharactersItemRequest,
  diarizedTranscriptWordsItemCharactersItemResponse,
} from '../../api/types/DiarizedTranscriptWordsItemCharactersItem';

export const DiarizedTranscriptWordsItemCharactersItem: core.serialization.Schema<
  DiarizedTranscriptWordsItemCharactersItem.Raw,
  ElevenLabs.DiarizedTranscriptWordsItemCharactersItem
> = diarizedTranscriptWordsItemCharactersItemResponse;

export declare namespace DiarizedTranscriptWordsItemCharactersItem {
  export interface Raw {
    text: string;
    start?: number | null;
    end?: number | null;
  }
}
