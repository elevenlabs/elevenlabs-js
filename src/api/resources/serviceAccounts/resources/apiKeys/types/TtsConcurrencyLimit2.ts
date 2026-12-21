import * as core from '../../../../../../core';

export const TtsConcurrencyLimit2 = {
  Clear: 'clear',
  NoUpdate: 'no_update',
} as const;

export type TtsConcurrencyLimit2 = (typeof TtsConcurrencyLimit2)[keyof typeof TtsConcurrencyLimit2];

export const ttsConcurrencyLimit2: core.serialization.Schema<any, TtsConcurrencyLimit2> =
  core.serialization.enum_(['clear', 'no_update']);
