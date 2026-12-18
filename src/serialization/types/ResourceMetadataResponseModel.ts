import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  resourceMetadataResponseModelRequest,
  resourceMetadataResponseModelResponse,
} from '../../api/types/ResourceMetadataResponseModel';
import type { ResourceMetadataResponseModelAnonymousAccessLevelOverride } from './ResourceMetadataResponseModelAnonymousAccessLevelOverride';
import type { ShareOptionResponseModel } from './ShareOptionResponseModel';
import type { WorkspaceResourceType } from './WorkspaceResourceType';

export const ResourceMetadataResponseModel: core.serialization.Schema<
  ResourceMetadataResponseModel.Raw,
  ElevenLabs.ResourceMetadataResponseModel
> = resourceMetadataResponseModelResponse;

export declare namespace ResourceMetadataResponseModel {
  export interface Raw {
    resource_id: string;
    resource_name: string | null;
    resource_type: WorkspaceResourceType.Raw;
    creator_user_id: string | null;
    anonymous_access_level_override: ResourceMetadataResponseModelAnonymousAccessLevelOverride.Raw | null;
    role_to_group_ids: Record<string, string[]>;
    share_options: ShareOptionResponseModel.Raw[];
  }
}
