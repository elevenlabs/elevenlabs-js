import * as core from '../../core';

export const FeedbackType = {
  Feedback: 'feedback',
} as const;

export type FeedbackType = (typeof FeedbackType)[keyof typeof FeedbackType];

export const feedbackType: core.serialization.Schema<any, FeedbackType> =
  core.serialization.stringLiteral('feedback');
