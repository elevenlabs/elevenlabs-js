import * as core from '../../../../../../core';

export const ListTestsRequestSortMode = {
  Default: 'default',
  FoldersFirst: 'folders_first',
} as const;

export type ListTestsRequestSortMode =
  (typeof ListTestsRequestSortMode)[keyof typeof ListTestsRequestSortMode];

export const listTestsRequestSortMode: core.serialization.Schema<any, ListTestsRequestSortMode> =
  core.serialization.enum_(['default', 'folders_first']);
