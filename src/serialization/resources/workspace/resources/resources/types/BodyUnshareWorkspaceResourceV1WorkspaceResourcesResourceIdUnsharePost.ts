import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  bodyUnshareWorkspaceResourceV1WorkspaceResourcesResourceIdUnsharePostRequest,
  bodyUnshareWorkspaceResourceV1WorkspaceResourcesResourceIdUnsharePostResponse,
} from '../../../../../../api/resources/workspace/resources/resources/types/BodyUnshareWorkspaceResourceV1WorkspaceResourcesResourceIdUnsharePost';
import type { WorkspaceResourceType } from '../../../../../types/WorkspaceResourceType';

export const BodyUnshareWorkspaceResourceV1WorkspaceResourcesResourceIdUnsharePost: core.serialization.Schema<
  BodyUnshareWorkspaceResourceV1WorkspaceResourcesResourceIdUnsharePost.Raw,
  ElevenLabs.workspace.resources.BodyUnshareWorkspaceResourceV1WorkspaceResourcesResourceIdUnsharePost
> = bodyUnshareWorkspaceResourceV1WorkspaceResourcesResourceIdUnsharePostResponse;

export declare namespace BodyUnshareWorkspaceResourceV1WorkspaceResourcesResourceIdUnsharePost {
  export interface Raw {
    resource_type: WorkspaceResourceType.Raw;
    user_email?: string | null;
    group_id?: string | null;
    workspace_api_key_id?: string | null;
  }
}
