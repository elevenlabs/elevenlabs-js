import * as core from '../../core';
import {
  NumericDistributionAggregate,
  numericDistributionAggregate,
} from './NumericDistributionAggregate';

export interface TopicSentimentAggregate {
  sentiment?: NumericDistributionAggregate;
  frustration?: NumericDistributionAggregate;
  positiveCount?: number;
  neutralCount?: number;
  negativeCount?: number;
}
/**
 * zurg schema for the TopicSentimentAggregate model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const topicSentimentAggregate: core.serialization.Schema<any, TopicSentimentAggregate> =
  core.serialization.object({
    sentiment: core.serialization.lazy(() => numericDistributionAggregate).optional(),
    frustration: core.serialization.lazy(() => numericDistributionAggregate).optional(),
    positiveCount: core.serialization.property(
      'positive_count',
      core.serialization.number().optional(),
    ),
    neutralCount: core.serialization.property(
      'neutral_count',
      core.serialization.number().optional(),
    ),
    negativeCount: core.serialization.property(
      'negative_count',
      core.serialization.number().optional(),
    ),
  });
export const topicSentimentAggregateResponse = topicSentimentAggregate;
export const topicSentimentAggregateRequest = topicSentimentAggregate;
