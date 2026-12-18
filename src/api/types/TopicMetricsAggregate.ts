import * as core from '../../core';
import { TopicSentimentAggregate, topicSentimentAggregate } from './TopicSentimentAggregate';
import {
  TopicEvaluationCriteriaAggregate,
  topicEvaluationCriteriaAggregate,
} from './TopicEvaluationCriteriaAggregate';

export interface TopicMetricsAggregate {
  conversationCount?: number;
  sentiment?: TopicSentimentAggregate;
  evaluationCriteria?: TopicEvaluationCriteriaAggregate[];
}
/**
 * zurg schema for the TopicMetricsAggregate model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const topicMetricsAggregate: core.serialization.Schema<any, TopicMetricsAggregate> =
  core.serialization.object({
    conversationCount: core.serialization.property(
      'conversation_count',
      core.serialization.number().optional(),
    ),
    sentiment: core.serialization.lazy(() => topicSentimentAggregate).optional(),
    evaluationCriteria: core.serialization.property(
      'evaluation_criteria',
      core.serialization
        .list(core.serialization.lazy(() => topicEvaluationCriteriaAggregate))
        .optional(),
    ),
  });
export const topicMetricsAggregateResponse = topicMetricsAggregate;
export const topicMetricsAggregateRequest = topicMetricsAggregate;
