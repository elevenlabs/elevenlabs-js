import * as core from '../../core';

export const FrustratedConversationRefOverallLabel = {
  Positive: 'positive',
  Neutral: 'neutral',
  Negative: 'negative',
} as const;

export type FrustratedConversationRefOverallLabel =
  (typeof FrustratedConversationRefOverallLabel)[keyof typeof FrustratedConversationRefOverallLabel];

export const frustratedConversationRefOverallLabel: core.serialization.Schema<
  any,
  FrustratedConversationRefOverallLabel
> = core.serialization.enum_(['positive', 'neutral', 'negative']);
