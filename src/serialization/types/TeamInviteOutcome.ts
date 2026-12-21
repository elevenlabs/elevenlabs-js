import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { teamInviteOutcome } from '../../api/types/TeamInviteOutcome';

export const TeamInviteOutcome: core.serialization.Schema<
  TeamInviteOutcome.Raw,
  ElevenLabs.TeamInviteOutcome
> = teamInviteOutcome;

export declare namespace TeamInviteOutcome {
  export type Raw = 'invited' | 'failed';
}
