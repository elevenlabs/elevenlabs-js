import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { teamInviteRequestRole } from '../../api/types/TeamInviteRequestRole';

export const TeamInviteRequestRole: core.serialization.Schema<
  TeamInviteRequestRole.Raw,
  ElevenLabs.TeamInviteRequestRole
> = teamInviteRequestRole;

export declare namespace TeamInviteRequestRole {
  export type Raw = 'workspace_admin' | 'workspace_member';
}
