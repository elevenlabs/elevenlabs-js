import * as core from '../../core';

export const ConversationSentimentAnalysisOverallLabel = {
  Positive: 'positive',
  Neutral: 'neutral',
  Negative: 'negative',
} as const;

export type ConversationSentimentAnalysisOverallLabel =
  (typeof ConversationSentimentAnalysisOverallLabel)[keyof typeof ConversationSentimentAnalysisOverallLabel];

export const conversationSentimentAnalysisOverallLabel: core.serialization.Schema<
  any,
  ConversationSentimentAnalysisOverallLabel
> = core.serialization.enum_(['positive', 'neutral', 'negative']);
