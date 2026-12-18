import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { messageSearchSortBy } from '../../api/types/MessageSearchSortBy';

export const MessageSearchSortBy: core.serialization.Schema<
  MessageSearchSortBy.Raw,
  ElevenLabs.MessageSearchSortBy
> = messageSearchSortBy;

export declare namespace MessageSearchSortBy {
  export type Raw = 'search_score' | 'created_at';
}
