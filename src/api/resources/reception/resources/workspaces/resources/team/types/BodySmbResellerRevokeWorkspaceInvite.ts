import * as core from '../../../../../../../../core';

export interface BodySmbResellerRevokeWorkspaceInvite {
  /** Email address the invite was sent to. */
  email: string;
}
/**
 * zurg schema for the BodySmbResellerRevokeWorkspaceInvite model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodySmbResellerRevokeWorkspaceInvite: core.serialization.Schema<
  any,
  BodySmbResellerRevokeWorkspaceInvite
> = core.serialization.object({
  email: core.serialization.string(),
});
export const bodySmbResellerRevokeWorkspaceInviteResponse = bodySmbResellerRevokeWorkspaceInvite;
export const bodySmbResellerRevokeWorkspaceInviteRequest = bodySmbResellerRevokeWorkspaceInvite;
