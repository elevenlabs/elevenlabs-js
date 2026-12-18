import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  topicSentimentAggregateRequest,
  topicSentimentAggregateResponse,
} from '../../api/types/TopicSentimentAggregate';
import type { NumericDistributionAggregate } from './NumericDistributionAggregate';

export const TopicSentimentAggregate: core.serialization.Schema<
  TopicSentimentAggregate.Raw,
  ElevenLabs.TopicSentimentAggregate
> = topicSentimentAggregateResponse;

export declare namespace TopicSentimentAggregate {
  export interface Raw {
    sentiment?: NumericDistributionAggregate.Raw | null;
    frustration?: NumericDistributionAggregate.Raw | null;
    positive_count?: number | null;
    neutral_count?: number | null;
    negative_count?: number | null;
  }
}
