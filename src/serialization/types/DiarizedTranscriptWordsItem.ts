import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  diarizedTranscriptWordsItemRequest,
  diarizedTranscriptWordsItemResponse,
} from '../../api/types/DiarizedTranscriptWordsItem';
import type { DiarizedTranscriptWordsItemCharactersItem } from './DiarizedTranscriptWordsItemCharactersItem';
import type { DiarizedTranscriptWordsItemType } from './DiarizedTranscriptWordsItemType';

export const DiarizedTranscriptWordsItem: core.serialization.Schema<
  DiarizedTranscriptWordsItem.Raw,
  ElevenLabs.DiarizedTranscriptWordsItem
> = diarizedTranscriptWordsItemResponse;

export declare namespace DiarizedTranscriptWordsItem {
  export interface Raw {
    text: string;
    start?: number | null;
    end?: number | null;
    type: DiarizedTranscriptWordsItemType.Raw;
    speaker_id?: string | null;
    logprob: number;
    characters?: DiarizedTranscriptWordsItemCharactersItem.Raw[] | null;
    channel_index?: number | null;
  }
}
