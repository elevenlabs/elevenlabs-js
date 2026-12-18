import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { defaultSharingGroupResponseModelPermissionLevel } from '../../api/types/DefaultSharingGroupResponseModelPermissionLevel';

export const DefaultSharingGroupResponseModelPermissionLevel: core.serialization.Schema<
  DefaultSharingGroupResponseModelPermissionLevel.Raw,
  ElevenLabs.DefaultSharingGroupResponseModelPermissionLevel
> = defaultSharingGroupResponseModelPermissionLevel;

export declare namespace DefaultSharingGroupResponseModelPermissionLevel {
  export type Raw = 'admin' | 'editor' | 'viewer';
}
