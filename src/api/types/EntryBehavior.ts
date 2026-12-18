import * as core from '../../core';

export const EntryBehavior = {
  GenerateImmediately: 'generate_immediately',
  WaitForUser: 'wait_for_user',
  Auto: 'auto',
} as const;

export type EntryBehavior = (typeof EntryBehavior)[keyof typeof EntryBehavior];

export const entryBehavior: core.serialization.Schema<any, EntryBehavior> =
  core.serialization.enum_(['generate_immediately', 'wait_for_user', 'auto']);
