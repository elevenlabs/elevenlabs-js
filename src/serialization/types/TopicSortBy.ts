import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { topicSortBy } from '../../api/types/TopicSortBy';

export const TopicSortBy: core.serialization.Schema<TopicSortBy.Raw, ElevenLabs.TopicSortBy> =
  topicSortBy;

export declare namespace TopicSortBy {
  export type Raw = 'conversations' | 'sentiment' | 'success_rate' | 'frustration';
}
