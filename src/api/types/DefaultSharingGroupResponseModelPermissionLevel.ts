import * as core from '../../core';

export const DefaultSharingGroupResponseModelPermissionLevel = {
  Admin: 'admin',
  Editor: 'editor',
  Viewer: 'viewer',
} as const;

export type DefaultSharingGroupResponseModelPermissionLevel =
  (typeof DefaultSharingGroupResponseModelPermissionLevel)[keyof typeof DefaultSharingGroupResponseModelPermissionLevel];

export const defaultSharingGroupResponseModelPermissionLevel: core.serialization.Schema<
  any,
  DefaultSharingGroupResponseModelPermissionLevel
> = core.serialization.enum_(['admin', 'editor', 'viewer']);
