import * as core from '../../core';

export const DefaultSharingGroupConfigPermissionLevel = {
  Admin: 'admin',
  Editor: 'editor',
  Viewer: 'viewer',
} as const;

export type DefaultSharingGroupConfigPermissionLevel =
  (typeof DefaultSharingGroupConfigPermissionLevel)[keyof typeof DefaultSharingGroupConfigPermissionLevel];

export const defaultSharingGroupConfigPermissionLevel: core.serialization.Schema<
  any,
  DefaultSharingGroupConfigPermissionLevel
> = core.serialization.enum_(['admin', 'editor', 'viewer']);
