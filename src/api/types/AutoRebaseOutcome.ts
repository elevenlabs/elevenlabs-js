import * as core from '../../core';

export const AutoRebaseOutcome = {
  Succeeded: 'succeeded',
  Conflict: 'conflict',
  NoCommonAncestor: 'no_common_ancestor',
  Rejected: 'rejected',
  Error: 'error',
} as const;

export type AutoRebaseOutcome = (typeof AutoRebaseOutcome)[keyof typeof AutoRebaseOutcome];

export const autoRebaseOutcome: core.serialization.Schema<any, AutoRebaseOutcome> =
  core.serialization.enum_(['succeeded', 'conflict', 'no_common_ancestor', 'rejected', 'error']);
