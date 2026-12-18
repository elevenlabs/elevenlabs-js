import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  partialTranscriptWordsItemRequest,
  partialTranscriptWordsItemResponse,
} from '../../api/types/PartialTranscriptWordsItem';
import type { PartialTranscriptWordsItemCharactersItem } from './PartialTranscriptWordsItemCharactersItem';
import type { PartialTranscriptWordsItemType } from './PartialTranscriptWordsItemType';

export const PartialTranscriptWordsItem: core.serialization.Schema<
  PartialTranscriptWordsItem.Raw,
  ElevenLabs.PartialTranscriptWordsItem
> = partialTranscriptWordsItemResponse;

export declare namespace PartialTranscriptWordsItem {
  export interface Raw {
    text: string;
    start?: number | null;
    end?: number | null;
    type: PartialTranscriptWordsItemType.Raw;
    speaker_id?: string | null;
    logprob: number;
    characters?: PartialTranscriptWordsItemCharactersItem.Raw[] | null;
    channel_index?: number | null;
  }
}
