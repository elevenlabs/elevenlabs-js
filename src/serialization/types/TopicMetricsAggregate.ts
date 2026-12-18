import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  topicMetricsAggregateRequest,
  topicMetricsAggregateResponse,
} from '../../api/types/TopicMetricsAggregate';
import type { TopicEvaluationCriteriaAggregate } from './TopicEvaluationCriteriaAggregate';
import type { TopicSentimentAggregate } from './TopicSentimentAggregate';

export const TopicMetricsAggregate: core.serialization.Schema<
  TopicMetricsAggregate.Raw,
  ElevenLabs.TopicMetricsAggregate
> = topicMetricsAggregateResponse;

export declare namespace TopicMetricsAggregate {
  export interface Raw {
    conversation_count?: number | null;
    sentiment?: TopicSentimentAggregate.Raw | null;
    evaluation_criteria?: TopicEvaluationCriteriaAggregate.Raw[] | null;
  }
}
