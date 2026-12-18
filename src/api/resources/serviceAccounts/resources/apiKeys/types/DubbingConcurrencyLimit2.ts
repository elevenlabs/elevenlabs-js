import * as core from '../../../../../../core';

export const DubbingConcurrencyLimit2 = {
  Clear: 'clear',
  NoUpdate: 'no_update',
} as const;

export type DubbingConcurrencyLimit2 =
  (typeof DubbingConcurrencyLimit2)[keyof typeof DubbingConcurrencyLimit2];

export const dubbingConcurrencyLimit2: core.serialization.Schema<any, DubbingConcurrencyLimit2> =
  core.serialization.enum_(['clear', 'no_update']);
