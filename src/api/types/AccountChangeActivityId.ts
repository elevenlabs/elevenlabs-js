import * as core from '../../core';

export const accountChangeActivityId: core.serialization.Schema<any, AccountChangeActivityId> =
  core.serialization.number() as unknown as core.serialization.Schema<any, AccountChangeActivityId>;

export type AccountChangeActivityId = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 99;
