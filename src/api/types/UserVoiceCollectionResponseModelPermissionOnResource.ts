import * as core from '../../core';

export const UserVoiceCollectionResponseModelPermissionOnResource = {
  Admin: 'admin',
  Editor: 'editor',
  Commenter: 'commenter',
  Viewer: 'viewer',
} as const;

export type UserVoiceCollectionResponseModelPermissionOnResource =
  (typeof UserVoiceCollectionResponseModelPermissionOnResource)[keyof typeof UserVoiceCollectionResponseModelPermissionOnResource];

export const userVoiceCollectionResponseModelPermissionOnResource: core.serialization.Schema<
  any,
  UserVoiceCollectionResponseModelPermissionOnResource
> = core.serialization.enum_(['admin', 'editor', 'commenter', 'viewer']);
