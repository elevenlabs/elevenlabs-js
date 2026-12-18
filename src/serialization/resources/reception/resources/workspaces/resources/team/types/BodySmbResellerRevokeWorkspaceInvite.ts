import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  bodySmbResellerRevokeWorkspaceInviteRequest,
  bodySmbResellerRevokeWorkspaceInviteResponse,
} from '../../../../../../../../api/resources/reception/resources/workspaces/resources/team/types/BodySmbResellerRevokeWorkspaceInvite';

export const BodySmbResellerRevokeWorkspaceInvite: core.serialization.Schema<
  BodySmbResellerRevokeWorkspaceInvite.Raw,
  ElevenLabs.reception.workspaces.team.BodySmbResellerRevokeWorkspaceInvite
> = bodySmbResellerRevokeWorkspaceInviteResponse;

export declare namespace BodySmbResellerRevokeWorkspaceInvite {
  export interface Raw {
    email: string;
  }
}
