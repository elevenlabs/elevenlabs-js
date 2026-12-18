import * as core from '../../core';

export const GroupMusicConcurrencyLimit2 = {
  Unlimited: 'unlimited',
} as const;

export type GroupMusicConcurrencyLimit2 =
  (typeof GroupMusicConcurrencyLimit2)[keyof typeof GroupMusicConcurrencyLimit2];

export const groupMusicConcurrencyLimit2: core.serialization.Schema<
  any,
  GroupMusicConcurrencyLimit2
> = core.serialization.stringLiteral('unlimited');
