import * as core from '../../../../../../core';

export const BodyShareWorkspaceResourceV1WorkspaceResourcesResourceIdSharePostRole = {
  Admin: 'admin',
  Editor: 'editor',
  Commenter: 'commenter',
  Viewer: 'viewer',
} as const;

export type BodyShareWorkspaceResourceV1WorkspaceResourcesResourceIdSharePostRole =
  (typeof BodyShareWorkspaceResourceV1WorkspaceResourcesResourceIdSharePostRole)[keyof typeof BodyShareWorkspaceResourceV1WorkspaceResourcesResourceIdSharePostRole];

export const bodyShareWorkspaceResourceV1WorkspaceResourcesResourceIdSharePostRole: core.serialization.Schema<
  any,
  BodyShareWorkspaceResourceV1WorkspaceResourcesResourceIdSharePostRole
> = core.serialization.enum_(['admin', 'editor', 'commenter', 'viewer']);
