import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  bodySmbCancelTeamInviteRequest,
  bodySmbCancelTeamInviteResponse,
} from '../../../../../../../../api/resources/reception/resources/team/resources/invites/types/BodySmbCancelTeamInvite';

export const BodySmbCancelTeamInvite: core.serialization.Schema<
  BodySmbCancelTeamInvite.Raw,
  ElevenLabs.reception.team.invites.BodySmbCancelTeamInvite
> = bodySmbCancelTeamInviteResponse as unknown as core.serialization.Schema<
  BodySmbCancelTeamInvite.Raw,
  ElevenLabs.reception.team.invites.BodySmbCancelTeamInvite
>;

export declare namespace BodySmbCancelTeamInvite {
  export interface Raw {
    email: string;
  }
}
