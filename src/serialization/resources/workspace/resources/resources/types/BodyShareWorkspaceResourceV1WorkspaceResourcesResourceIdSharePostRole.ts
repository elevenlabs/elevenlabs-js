import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import { bodyShareWorkspaceResourceV1WorkspaceResourcesResourceIdSharePostRole } from '../../../../../../api/resources/workspace/resources/resources/types/BodyShareWorkspaceResourceV1WorkspaceResourcesResourceIdSharePostRole';

export const BodyShareWorkspaceResourceV1WorkspaceResourcesResourceIdSharePostRole: core.serialization.Schema<
  BodyShareWorkspaceResourceV1WorkspaceResourcesResourceIdSharePostRole.Raw,
  ElevenLabs.workspace.resources.BodyShareWorkspaceResourceV1WorkspaceResourcesResourceIdSharePostRole
> = bodyShareWorkspaceResourceV1WorkspaceResourcesResourceIdSharePostRole;

export declare namespace BodyShareWorkspaceResourceV1WorkspaceResourcesResourceIdSharePostRole {
  export type Raw = 'admin' | 'editor' | 'commenter' | 'viewer';
}
