import * as core from '../../core';

export const TeamInviteOutcome = {
  Invited: 'invited',
  Failed: 'failed',
} as const;

export type TeamInviteOutcome = (typeof TeamInviteOutcome)[keyof typeof TeamInviteOutcome];

export const teamInviteOutcome: core.serialization.Schema<any, TeamInviteOutcome> =
  core.serialization.enum_(['invited', 'failed']);
