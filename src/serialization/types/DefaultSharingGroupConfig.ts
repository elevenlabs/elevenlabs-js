import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  defaultSharingGroupConfigRequest,
  defaultSharingGroupConfigResponse,
} from '../../api/types/DefaultSharingGroupConfig';
import type { DefaultSharingGroupConfigPermissionLevel } from './DefaultSharingGroupConfigPermissionLevel';

export const DefaultSharingGroupConfig: core.serialization.Schema<
  DefaultSharingGroupConfig.Raw,
  ElevenLabs.DefaultSharingGroupConfig
> = defaultSharingGroupConfigResponse;

export declare namespace DefaultSharingGroupConfig {
  export interface Raw {
    group_id: string;
    permission_level: DefaultSharingGroupConfigPermissionLevel.Raw;
  }
}
