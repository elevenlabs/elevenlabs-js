import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  createTeamInviteRequestRequest,
  createTeamInviteRequestResponse,
} from '../../api/types/CreateTeamInviteRequest';
import type { CreateTeamInviteRequestRole } from './CreateTeamInviteRequestRole';

export const CreateTeamInviteRequest: core.serialization.Schema<
  CreateTeamInviteRequest.Raw,
  ElevenLabs.CreateTeamInviteRequest
> = createTeamInviteRequestResponse;

export declare namespace CreateTeamInviteRequest {
  export interface Raw {
    email: string;
    role?: CreateTeamInviteRequestRole.Raw | null;
  }
}
