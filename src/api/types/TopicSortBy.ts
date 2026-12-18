import * as core from '../../core';

export const TopicSortBy = {
  Conversations: 'conversations',
  Sentiment: 'sentiment',
  SuccessRate: 'success_rate',
  Frustration: 'frustration',
} as const;

export type TopicSortBy = (typeof TopicSortBy)[keyof typeof TopicSortBy];

export const topicSortBy: core.serialization.Schema<any, TopicSortBy> = core.serialization.enum_([
  'conversations',
  'sentiment',
  'success_rate',
  'frustration',
]);
