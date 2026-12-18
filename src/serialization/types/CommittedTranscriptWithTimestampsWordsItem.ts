import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  committedTranscriptWithTimestampsWordsItemRequest,
  committedTranscriptWithTimestampsWordsItemResponse,
} from '../../api/types/CommittedTranscriptWithTimestampsWordsItem';
import type { CommittedTranscriptWithTimestampsWordsItemCharactersItem } from './CommittedTranscriptWithTimestampsWordsItemCharactersItem';
import type { CommittedTranscriptWithTimestampsWordsItemType } from './CommittedTranscriptWithTimestampsWordsItemType';

export const CommittedTranscriptWithTimestampsWordsItem: core.serialization.Schema<
  CommittedTranscriptWithTimestampsWordsItem.Raw,
  ElevenLabs.CommittedTranscriptWithTimestampsWordsItem
> = committedTranscriptWithTimestampsWordsItemResponse;

export declare namespace CommittedTranscriptWithTimestampsWordsItem {
  export interface Raw {
    text: string;
    start?: number | null;
    end?: number | null;
    type: CommittedTranscriptWithTimestampsWordsItemType.Raw;
    speaker_id?: string | null;
    logprob: number;
    characters?: CommittedTranscriptWithTimestampsWordsItemCharactersItem.Raw[] | null;
    channel_index?: number | null;
  }
}
