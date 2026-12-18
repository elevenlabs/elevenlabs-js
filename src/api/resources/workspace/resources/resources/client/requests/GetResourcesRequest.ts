import {
  WorkspaceResourceType,
  workspaceResourceType,
} from '../../../../../../types/WorkspaceResourceType';

export interface GetResourcesRequest {
  /** Resource type of the target resource. */
  resourceType: WorkspaceResourceType;
}
