import * as core from '../../core';
import {
  ConversationSentimentAnalysisOverallLabel,
  conversationSentimentAnalysisOverallLabel,
} from './ConversationSentimentAnalysisOverallLabel';

export interface ConversationSentimentAnalysis {
  overallLabel: ConversationSentimentAnalysisOverallLabel;
  overallSentimentScore: number;
  overallFrustrationScore: number;
  minUserSentimentScore: number;
  maxUserFrustrationScore: number;
  numScoredUserTurns: number;
}
/**
 * zurg schema for the ConversationSentimentAnalysis model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const conversationSentimentAnalysis: core.serialization.Schema<
  any,
  ConversationSentimentAnalysis
> = core.serialization.object({
  overallLabel: core.serialization.property(
    'overall_label',
    core.serialization.lazy(() => conversationSentimentAnalysisOverallLabel),
  ),
  overallSentimentScore: core.serialization.property(
    'overall_sentiment_score',
    core.serialization.number(),
  ),
  overallFrustrationScore: core.serialization.property(
    'overall_frustration_score',
    core.serialization.number(),
  ),
  minUserSentimentScore: core.serialization.property(
    'min_user_sentiment_score',
    core.serialization.number(),
  ),
  maxUserFrustrationScore: core.serialization.property(
    'max_user_frustration_score',
    core.serialization.number(),
  ),
  numScoredUserTurns: core.serialization.property(
    'num_scored_user_turns',
    core.serialization.number(),
  ),
});
export const conversationSentimentAnalysisResponse = conversationSentimentAnalysis;
export const conversationSentimentAnalysisRequest = conversationSentimentAnalysis;
