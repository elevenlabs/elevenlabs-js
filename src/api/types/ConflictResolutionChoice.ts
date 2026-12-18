import * as core from '../../core';

export const ConflictResolutionChoice = {
  Source: 'source',
  Target: 'target',
  Custom: 'custom',
} as const;

export type ConflictResolutionChoice =
  (typeof ConflictResolutionChoice)[keyof typeof ConflictResolutionChoice];

export const conflictResolutionChoice: core.serialization.Schema<any, ConflictResolutionChoice> =
  core.serialization.enum_(['source', 'target', 'custom']);
