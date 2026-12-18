import * as core from '../../core';

export const SearchStrategy = {
  Cat: 'cat',
  Keyword: 'keyword',
  Semantic: 'semantic',
  Ls: 'ls',
} as const;

export type SearchStrategy = (typeof SearchStrategy)[keyof typeof SearchStrategy];

export const searchStrategy: core.serialization.Schema<any, SearchStrategy> =
  core.serialization.enum_(['cat', 'keyword', 'semantic', 'ls']);
