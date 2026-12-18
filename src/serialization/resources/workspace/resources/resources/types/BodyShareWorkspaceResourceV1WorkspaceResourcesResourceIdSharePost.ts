import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  bodyShareWorkspaceResourceV1WorkspaceResourcesResourceIdSharePostRequest,
  bodyShareWorkspaceResourceV1WorkspaceResourcesResourceIdSharePostResponse,
} from '../../../../../../api/resources/workspace/resources/resources/types/BodyShareWorkspaceResourceV1WorkspaceResourcesResourceIdSharePost';
import type { WorkspaceResourceType } from '../../../../../types/WorkspaceResourceType';
import type { BodyShareWorkspaceResourceV1WorkspaceResourcesResourceIdSharePostRole } from './BodyShareWorkspaceResourceV1WorkspaceResourcesResourceIdSharePostRole';

export const BodyShareWorkspaceResourceV1WorkspaceResourcesResourceIdSharePost: core.serialization.Schema<
  BodyShareWorkspaceResourceV1WorkspaceResourcesResourceIdSharePost.Raw,
  ElevenLabs.workspace.resources.BodyShareWorkspaceResourceV1WorkspaceResourcesResourceIdSharePost
> = bodyShareWorkspaceResourceV1WorkspaceResourcesResourceIdSharePostResponse;

export declare namespace BodyShareWorkspaceResourceV1WorkspaceResourcesResourceIdSharePost {
  export interface Raw {
    role: BodyShareWorkspaceResourceV1WorkspaceResourcesResourceIdSharePostRole.Raw;
    resource_type: WorkspaceResourceType.Raw;
    user_email?: string | null;
    group_id?: string | null;
    workspace_api_key_id?: string | null;
  }
}
