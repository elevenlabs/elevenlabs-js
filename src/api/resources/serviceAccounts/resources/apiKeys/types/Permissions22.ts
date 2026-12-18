import * as core from '../../../../../../core';

export const Permissions22 = {
  All: 'all',
  NoUpdate: 'no_update',
} as const;

export type Permissions22 = (typeof Permissions22)[keyof typeof Permissions22];

export const permissions22: core.serialization.Schema<any, Permissions22> =
  core.serialization.enum_(['all', 'no_update']);
