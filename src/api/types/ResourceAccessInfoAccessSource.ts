import * as core from '../../core';

export const ResourceAccessInfoAccessSource = {
  Creator: 'creator',
  Explicit: 'explicit',
  WorkspaceAdmin: 'workspace_admin',
  WorkspaceDefault: 'workspace_default',
} as const;

export type ResourceAccessInfoAccessSource =
  (typeof ResourceAccessInfoAccessSource)[keyof typeof ResourceAccessInfoAccessSource];

export const resourceAccessInfoAccessSource: core.serialization.Schema<
  any,
  ResourceAccessInfoAccessSource
> = core.serialization.enum_(['creator', 'explicit', 'workspace_admin', 'workspace_default']);
