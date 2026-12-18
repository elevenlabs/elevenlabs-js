import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  teamInviteResultRequest,
  teamInviteResultResponse,
} from '../../api/types/TeamInviteResult';
import type { TeamInviteOutcome } from './TeamInviteOutcome';

export const TeamInviteResult: core.serialization.Schema<
  TeamInviteResult.Raw,
  ElevenLabs.TeamInviteResult
> = teamInviteResultResponse;

export declare namespace TeamInviteResult {
  export interface Raw {
    email: string;
    outcome: TeamInviteOutcome.Raw;
    error_status?: string | null;
  }
}
