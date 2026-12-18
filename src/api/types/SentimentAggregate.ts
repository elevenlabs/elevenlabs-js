import * as core from '../../core';

export interface SentimentAggregate {
  scoredConversationCount: number;
  positiveCount: number;
  neutralCount: number;
  negativeCount: number;
  averageSentimentScore?: number;
  averageFrustrationScore?: number;
  recentScoredConversationCount: number;
  recentPositiveCount: number;
  recentNeutralCount: number;
  recentNegativeCount: number;
  recentAverageSentimentScore?: number;
  recentAverageFrustrationScore?: number;
}
/**
 * zurg schema for the SentimentAggregate model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const sentimentAggregate: core.serialization.Schema<any, SentimentAggregate> =
  core.serialization.object({
    scoredConversationCount: core.serialization.property(
      'scored_conversation_count',
      core.serialization.number(),
    ),
    positiveCount: core.serialization.property('positive_count', core.serialization.number()),
    neutralCount: core.serialization.property('neutral_count', core.serialization.number()),
    negativeCount: core.serialization.property('negative_count', core.serialization.number()),
    averageSentimentScore: core.serialization.property(
      'average_sentiment_score',
      core.serialization.number().optional(),
    ),
    averageFrustrationScore: core.serialization.property(
      'average_frustration_score',
      core.serialization.number().optional(),
    ),
    recentScoredConversationCount: core.serialization.property(
      'recent_scored_conversation_count',
      core.serialization.number(),
    ),
    recentPositiveCount: core.serialization.property(
      'recent_positive_count',
      core.serialization.number(),
    ),
    recentNeutralCount: core.serialization.property(
      'recent_neutral_count',
      core.serialization.number(),
    ),
    recentNegativeCount: core.serialization.property(
      'recent_negative_count',
      core.serialization.number(),
    ),
    recentAverageSentimentScore: core.serialization.property(
      'recent_average_sentiment_score',
      core.serialization.number().optional(),
    ),
    recentAverageFrustrationScore: core.serialization.property(
      'recent_average_frustration_score',
      core.serialization.number().optional(),
    ),
  });
export const sentimentAggregateResponse = sentimentAggregate;
export const sentimentAggregateRequest = sentimentAggregate;
