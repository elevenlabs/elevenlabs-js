import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  bodySmbUpdateTeamMemberRoleRequest,
  bodySmbUpdateTeamMemberRoleResponse,
} from '../../../../../../../../api/resources/reception/resources/team/resources/members/types/BodySmbUpdateTeamMemberRole';
import type { BodySmbUpdateTeamMemberRoleRole } from './BodySmbUpdateTeamMemberRoleRole';

export const BodySmbUpdateTeamMemberRole: core.serialization.Schema<
  BodySmbUpdateTeamMemberRole.Raw,
  ElevenLabs.reception.team.members.BodySmbUpdateTeamMemberRole
> = bodySmbUpdateTeamMemberRoleResponse as unknown as core.serialization.Schema<
  BodySmbUpdateTeamMemberRole.Raw,
  ElevenLabs.reception.team.members.BodySmbUpdateTeamMemberRole
>;

export declare namespace BodySmbUpdateTeamMemberRole {
  export interface Raw {
    role: BodySmbUpdateTeamMemberRoleRole.Raw;
  }
}
