import * as core from '../../../../../../../../core';

export interface BodySmbResellerResendWorkspaceInvite {
  /** Email address the invite was sent to. */
  email: string;
}
/**
 * zurg schema for the BodySmbResellerResendWorkspaceInvite model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodySmbResellerResendWorkspaceInvite: core.serialization.Schema<
  any,
  BodySmbResellerResendWorkspaceInvite
> = core.serialization.object({
  email: core.serialization.string(),
});
export const bodySmbResellerResendWorkspaceInviteResponse = bodySmbResellerResendWorkspaceInvite;
export const bodySmbResellerResendWorkspaceInviteRequest = bodySmbResellerResendWorkspaceInvite;
