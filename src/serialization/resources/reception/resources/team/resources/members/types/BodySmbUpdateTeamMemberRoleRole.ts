import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import { bodySmbUpdateTeamMemberRoleRole } from '../../../../../../../../api/resources/reception/resources/team/resources/members/types/BodySmbUpdateTeamMemberRoleRole';

export const BodySmbUpdateTeamMemberRoleRole: core.serialization.Schema<
  BodySmbUpdateTeamMemberRoleRole.Raw,
  ElevenLabs.reception.team.members.BodySmbUpdateTeamMemberRoleRole
> = bodySmbUpdateTeamMemberRoleRole;

export declare namespace BodySmbUpdateTeamMemberRoleRole {
  export type Raw = 'workspace_admin' | 'workspace_member';
}
