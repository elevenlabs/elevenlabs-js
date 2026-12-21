import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  bodySmbResellerResendWorkspaceInviteRequest,
  bodySmbResellerResendWorkspaceInviteResponse,
} from '../../../../../../../../api/resources/reception/resources/workspaces/resources/team/types/BodySmbResellerResendWorkspaceInvite';

export const BodySmbResellerResendWorkspaceInvite: core.serialization.Schema<
  BodySmbResellerResendWorkspaceInvite.Raw,
  ElevenLabs.reception.workspaces.team.BodySmbResellerResendWorkspaceInvite
> = bodySmbResellerResendWorkspaceInviteResponse;

export declare namespace BodySmbResellerResendWorkspaceInvite {
  export interface Raw {
    email: string;
  }
}
