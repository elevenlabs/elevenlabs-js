import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  messagesSearchResponseRequest,
  messagesSearchResponseResponse,
} from '../../api/types/MessagesSearchResponse';
import type { ListResponseMeta } from './ListResponseMeta';
import type { MessagesSearchResult } from './MessagesSearchResult';

export const MessagesSearchResponse: core.serialization.Schema<
  MessagesSearchResponse.Raw,
  ElevenLabs.MessagesSearchResponse
> = messagesSearchResponseResponse;

export declare namespace MessagesSearchResponse {
  export interface Raw {
    meta?: ListResponseMeta.Raw | null;
    results: MessagesSearchResult.Raw[];
    next_cursor?: string | null;
    has_more: boolean;
  }
}
