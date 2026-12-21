import * as core from '../../core';

export const UserMemoryScale = {
  Minimal: 'minimal',
  Balanced: 'balanced',
  Maximum: 'maximum',
} as const;

export type UserMemoryScale = (typeof UserMemoryScale)[keyof typeof UserMemoryScale];

export const userMemoryScale: core.serialization.Schema<any, UserMemoryScale> =
  core.serialization.enum_(['minimal', 'balanced', 'maximum']);
