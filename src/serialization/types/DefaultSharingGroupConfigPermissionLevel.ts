import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { defaultSharingGroupConfigPermissionLevel } from '../../api/types/DefaultSharingGroupConfigPermissionLevel';

export const DefaultSharingGroupConfigPermissionLevel: core.serialization.Schema<
  DefaultSharingGroupConfigPermissionLevel.Raw,
  ElevenLabs.DefaultSharingGroupConfigPermissionLevel
> = defaultSharingGroupConfigPermissionLevel;

export declare namespace DefaultSharingGroupConfigPermissionLevel {
  export type Raw = 'admin' | 'editor' | 'viewer';
}
