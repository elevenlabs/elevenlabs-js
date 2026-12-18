import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  setWorkspaceThirdPartyDisablingPolicyV1WorkspacesApiKeysThirdPartyDisablingPostRequest,
  workspaceThirdPartyDisablingPolicyV1WorkspacesApiKeysThirdPartyDisablingPostResponse,
} from '../../../../api/resources/workspace/types/BodySetWorkspaceThirdPartyDisablingPolicyV1WorkspacesApiKeysThirdPartyDisablingPost';

export const BodySetWorkspaceThirdPartyDisablingPolicyV1WorkspacesApiKeysThirdPartyDisablingPost: core.serialization.Schema<
  BodySetWorkspaceThirdPartyDisablingPolicyV1WorkspacesApiKeysThirdPartyDisablingPost.Raw,
  ElevenLabs.workspace.BodySetWorkspaceThirdPartyDisablingPolicyV1WorkspacesApiKeysThirdPartyDisablingPost
> = workspaceThirdPartyDisablingPolicyV1WorkspacesApiKeysThirdPartyDisablingPostResponse;

export declare namespace BodySetWorkspaceThirdPartyDisablingPolicyV1WorkspacesApiKeysThirdPartyDisablingPost {
  export interface Raw {
    third_party_disable_allowed?: boolean | null;
  }
}
