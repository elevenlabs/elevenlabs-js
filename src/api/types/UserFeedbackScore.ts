import * as core from '../../core';

export const UserFeedbackScore = {
  Like: 'like',
  Dislike: 'dislike',
} as const;

export type UserFeedbackScore = (typeof UserFeedbackScore)[keyof typeof UserFeedbackScore];

export const userFeedbackScore: core.serialization.Schema<any, UserFeedbackScore> =
  core.serialization.enum_(['like', 'dislike']);
