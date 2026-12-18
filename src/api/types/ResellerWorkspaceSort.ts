import * as core from '../../core';

export const ResellerWorkspaceSort = {
  Newest: 'newest',
  Oldest: 'oldest',
  Name: 'name',
} as const;

export type ResellerWorkspaceSort =
  (typeof ResellerWorkspaceSort)[keyof typeof ResellerWorkspaceSort];

export const resellerWorkspaceSort: core.serialization.Schema<any, ResellerWorkspaceSort> =
  core.serialization.enum_(['newest', 'oldest', 'name']);
