import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  committedTranscriptWithTimestampsWordsItemCharactersItemRequest,
  committedTranscriptWithTimestampsWordsItemCharactersItemResponse,
} from '../../api/types/CommittedTranscriptWithTimestampsWordsItemCharactersItem';

export const CommittedTranscriptWithTimestampsWordsItemCharactersItem: core.serialization.Schema<
  CommittedTranscriptWithTimestampsWordsItemCharactersItem.Raw,
  ElevenLabs.CommittedTranscriptWithTimestampsWordsItemCharactersItem
> = committedTranscriptWithTimestampsWordsItemCharactersItemResponse;

export declare namespace CommittedTranscriptWithTimestampsWordsItemCharactersItem {
  export interface Raw {
    text: string;
    start?: number | null;
    end?: number | null;
  }
}
