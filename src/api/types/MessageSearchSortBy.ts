import * as core from '../../core';

export const MessageSearchSortBy = {
  SearchScore: 'search_score',
  CreatedAt: 'created_at',
} as const;

export type MessageSearchSortBy = (typeof MessageSearchSortBy)[keyof typeof MessageSearchSortBy];

export const messageSearchSortBy: core.serialization.Schema<any, MessageSearchSortBy> =
  core.serialization.enum_(['search_score', 'created_at']);
