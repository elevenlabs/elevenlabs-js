import * as core from '../../core';

export const FeedbackScore = {
  Like: 'like',
  Dislike: 'dislike',
} as const;

export type FeedbackScore = (typeof FeedbackScore)[keyof typeof FeedbackScore];

export const feedbackScore: core.serialization.Schema<any, FeedbackScore> =
  core.serialization.enum_(['like', 'dislike']);
