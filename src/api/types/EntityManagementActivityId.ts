import * as core from '../../core';

export const entityManagementActivityId: core.serialization.Schema<
  any,
  EntityManagementActivityId
> = core.serialization.number() as unknown as core.serialization.Schema<
  any,
  EntityManagementActivityId
>;

export type EntityManagementActivityId =
  | 0
  | 1
  | 2
  | 3
  | 4
  | 5
  | 6
  | 7
  | 8
  | 9
  | 10
  | 11
  | 12
  | 13
  | 99;
