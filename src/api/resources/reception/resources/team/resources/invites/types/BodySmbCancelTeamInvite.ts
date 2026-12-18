import * as core from '../../../../../../../../core';
import { BodySmbCancelTeamInvite } from '../client/requests/BodySmbCancelTeamInvite';

export type { BodySmbCancelTeamInvite };
/**
 * zurg schema for the BodySmbCancelTeamInvite model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodySmbCancelTeamInvite = core.serialization.object({
  email: core.serialization.string(),
});
export const bodySmbCancelTeamInviteResponse = bodySmbCancelTeamInvite;
export const bodySmbCancelTeamInviteRequest = bodySmbCancelTeamInvite;
