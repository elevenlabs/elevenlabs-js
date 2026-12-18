import * as core from '../../../../../../core';

export const AllowedIps2 = {
  Clear: 'clear',
  NoUpdate: 'no_update',
} as const;

export type AllowedIps2 = (typeof AllowedIps2)[keyof typeof AllowedIps2];

export const allowedIps2: core.serialization.Schema<any, AllowedIps2> = core.serialization.enum_([
  'clear',
  'no_update',
]);
