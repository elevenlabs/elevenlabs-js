import * as core from '../../core';

export const ListNewActivityParamsSmbToolType = {
  ListNewActivity: 'list_new_activity',
} as const;

export type ListNewActivityParamsSmbToolType =
  (typeof ListNewActivityParamsSmbToolType)[keyof typeof ListNewActivityParamsSmbToolType];

export const listNewActivityParamsSmbToolType: core.serialization.Schema<
  any,
  ListNewActivityParamsSmbToolType
> = core.serialization.stringLiteral('list_new_activity');
