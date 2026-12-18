import * as core from '../../core';

export const UsersSortBy = {
  LastContactUnixSecs: 'last_contact_unix_secs',
  ConversationCount: 'conversation_count',
  AverageSentimentScore: 'average_sentiment_score',
} as const;

export type UsersSortBy = (typeof UsersSortBy)[keyof typeof UsersSortBy];

export const usersSortBy: core.serialization.Schema<any, UsersSortBy> = core.serialization.enum_([
  'last_contact_unix_secs',
  'conversation_count',
  'average_sentiment_score',
]);
