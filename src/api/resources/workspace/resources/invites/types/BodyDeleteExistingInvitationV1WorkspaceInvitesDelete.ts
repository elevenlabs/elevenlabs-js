import * as core from '../../../../../../core';

export interface BodyDeleteExistingInvitationV1WorkspaceInvitesDelete {
  /** The email of the customer */
  email: string;
}
/**
 * zurg schema for the BodyDeleteExistingInvitationV1WorkspaceInvitesDelete model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyDeleteExistingInvitationV1WorkspaceInvitesDelete: core.serialization.Schema<
  any,
  BodyDeleteExistingInvitationV1WorkspaceInvitesDelete
> = core.serialization.object({
  email: core.serialization.string(),
});
export const bodyDeleteExistingInvitationV1WorkspaceInvitesDeleteResponse =
  bodyDeleteExistingInvitationV1WorkspaceInvitesDelete;
export const bodyDeleteExistingInvitationV1WorkspaceInvitesDeleteRequest =
  bodyDeleteExistingInvitationV1WorkspaceInvitesDelete;
