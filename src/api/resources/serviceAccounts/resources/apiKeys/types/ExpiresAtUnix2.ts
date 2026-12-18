import * as core from '../../../../../../core';

export const ExpiresAtUnix2 = {
  Clear: 'clear',
  NoUpdate: 'no_update',
} as const;

export type ExpiresAtUnix2 = (typeof ExpiresAtUnix2)[keyof typeof ExpiresAtUnix2];

export const expiresAtUnix2: core.serialization.Schema<any, ExpiresAtUnix2> =
  core.serialization.enum_(['clear', 'no_update']);
