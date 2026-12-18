import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  messagesSearchResultRequest,
  messagesSearchResultResponse,
} from '../../api/types/MessagesSearchResult';
import type { SearchHighlightSegment } from './SearchHighlightSegment';

export const MessagesSearchResult: core.serialization.Schema<
  MessagesSearchResult.Raw,
  ElevenLabs.MessagesSearchResult
> = messagesSearchResultResponse;

export declare namespace MessagesSearchResult {
  export interface Raw {
    conversation_id: string;
    agent_id: string;
    agent_name?: string | null;
    transcript_index: number;
    chunk_text: string;
    chunk_highlights?: SearchHighlightSegment.Raw[] | null;
    score: number;
    conversation_start_time_unix_secs: number;
  }
}
