import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  partialTranscriptWordsItemCharactersItemRequest,
  partialTranscriptWordsItemCharactersItemResponse,
} from '../../api/types/PartialTranscriptWordsItemCharactersItem';

export const PartialTranscriptWordsItemCharactersItem: core.serialization.Schema<
  PartialTranscriptWordsItemCharactersItem.Raw,
  ElevenLabs.PartialTranscriptWordsItemCharactersItem
> = partialTranscriptWordsItemCharactersItemResponse;

export declare namespace PartialTranscriptWordsItemCharactersItem {
  export interface Raw {
    text: string;
    start?: number | null;
    end?: number | null;
  }
}
