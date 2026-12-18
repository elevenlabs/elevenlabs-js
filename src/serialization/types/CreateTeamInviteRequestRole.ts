import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { createTeamInviteRequestRole } from '../../api/types/CreateTeamInviteRequestRole';

export const CreateTeamInviteRequestRole: core.serialization.Schema<
  CreateTeamInviteRequestRole.Raw,
  ElevenLabs.CreateTeamInviteRequestRole
> = createTeamInviteRequestRole;

export declare namespace CreateTeamInviteRequestRole {
  export type Raw = 'workspace_admin' | 'workspace_member';
}
