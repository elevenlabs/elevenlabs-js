import * as core from '../../core';

export const GroupPvcLimit2 = {
  Unlimited: 'unlimited',
} as const;

export type GroupPvcLimit2 = (typeof GroupPvcLimit2)[keyof typeof GroupPvcLimit2];

export const groupPvcLimit2: core.serialization.Schema<any, GroupPvcLimit2> =
  core.serialization.stringLiteral('unlimited');
