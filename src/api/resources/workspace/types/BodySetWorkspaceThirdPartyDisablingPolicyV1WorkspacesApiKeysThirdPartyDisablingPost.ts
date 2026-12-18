import * as core from '../../../../core';

export interface BodySetWorkspaceThirdPartyDisablingPolicyV1WorkspacesApiKeysThirdPartyDisablingPost {
  /** `true` forces every key in the workspace to be disable-able by its holder; `false` forbids it for every key; `null` clears the override (per-key values and the plan default apply). */
  thirdPartyDisableAllowed?: boolean;
}
/**
 * zurg schema for the BodySetWorkspaceThirdPartyDisablingPolicyV1WorkspacesApiKeysThirdPartyDisablingPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodySetWorkspaceThirdPartyDisablingPolicyV1WorkspacesApiKeysThirdPartyDisablingPost: core.serialization.Schema<
  any,
  BodySetWorkspaceThirdPartyDisablingPolicyV1WorkspacesApiKeysThirdPartyDisablingPost
> = core.serialization.object({
  thirdPartyDisableAllowed: core.serialization.property(
    'third_party_disable_allowed',
    core.serialization.boolean().optional(),
  ),
});
export const workspaceThirdPartyDisablingPolicyV1WorkspacesApiKeysThirdPartyDisablingPostResponse =
  bodySetWorkspaceThirdPartyDisablingPolicyV1WorkspacesApiKeysThirdPartyDisablingPost;
export const setWorkspaceThirdPartyDisablingPolicyV1WorkspacesApiKeysThirdPartyDisablingPostRequest =
  bodySetWorkspaceThirdPartyDisablingPolicyV1WorkspacesApiKeysThirdPartyDisablingPost;
