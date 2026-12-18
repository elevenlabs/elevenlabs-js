import * as core from '../../../../../../../../core';
import {
  BodySmbUpdateTeamMemberRoleRole,
  bodySmbUpdateTeamMemberRoleRole,
} from './BodySmbUpdateTeamMemberRoleRole';
import { BodySmbUpdateTeamMemberRole } from '../client/requests/BodySmbUpdateTeamMemberRole';

export type { BodySmbUpdateTeamMemberRole };
/**
 * zurg schema for the BodySmbUpdateTeamMemberRole model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodySmbUpdateTeamMemberRole = core.serialization.object({
  role: core.serialization.lazy(() => bodySmbUpdateTeamMemberRoleRole),
});
export const bodySmbUpdateTeamMemberRoleResponse = bodySmbUpdateTeamMemberRole;
export const bodySmbUpdateTeamMemberRoleRequest = bodySmbUpdateTeamMemberRole;
