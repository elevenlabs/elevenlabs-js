import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  teamInviteRequestRequest,
  teamInviteRequestResponse,
} from '../../api/types/TeamInviteRequest';
import type { TeamInviteRequestRole } from './TeamInviteRequestRole';

export const TeamInviteRequest: core.serialization.Schema<
  TeamInviteRequest.Raw,
  ElevenLabs.TeamInviteRequest
> = teamInviteRequestResponse;

export declare namespace TeamInviteRequest {
  export interface Raw {
    email: string;
    role?: TeamInviteRequestRole.Raw | null;
  }
}
