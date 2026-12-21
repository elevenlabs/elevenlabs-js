import * as core from '../../../../core';

export const GetSharedVoicesRequestSort = {
  CreatedDate: 'created_date',
  UsageCharacterCount1Y: 'usage_character_count_1y',
  Trending: 'trending',
  ClonedByCount: 'cloned_by_count',
} as const;

export type GetSharedVoicesRequestSort =
  (typeof GetSharedVoicesRequestSort)[keyof typeof GetSharedVoicesRequestSort];

export const getSharedVoicesRequestSort: core.serialization.Schema<
  any,
  GetSharedVoicesRequestSort
> = core.serialization.enum_([
  'created_date',
  'usage_character_count_1y',
  'trending',
  'cloned_by_count',
]);
