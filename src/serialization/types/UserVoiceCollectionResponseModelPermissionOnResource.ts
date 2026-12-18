import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { userVoiceCollectionResponseModelPermissionOnResource } from '../../api/types/UserVoiceCollectionResponseModelPermissionOnResource';

export const UserVoiceCollectionResponseModelPermissionOnResource: core.serialization.Schema<
  UserVoiceCollectionResponseModelPermissionOnResource.Raw,
  ElevenLabs.UserVoiceCollectionResponseModelPermissionOnResource
> = userVoiceCollectionResponseModelPermissionOnResource;

export declare namespace UserVoiceCollectionResponseModelPermissionOnResource {
  export type Raw = 'admin' | 'editor' | 'commenter' | 'viewer';
}
