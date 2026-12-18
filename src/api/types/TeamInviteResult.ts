import * as core from '../../core';
import { TeamInviteOutcome, teamInviteOutcome } from './TeamInviteOutcome';

export interface TeamInviteResult {
  email: string;
  outcome: TeamInviteOutcome;
  errorStatus?: string;
}
/**
 * zurg schema for the TeamInviteResult model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const teamInviteResult: core.serialization.Schema<any, TeamInviteResult> =
  core.serialization.object({
    email: core.serialization.string(),
    outcome: core.serialization.lazy(() => teamInviteOutcome),
    errorStatus: core.serialization.property(
      'error_status',
      core.serialization.string().optional(),
    ),
  });
export const teamInviteResultResponse = teamInviteResult;
export const teamInviteResultRequest = teamInviteResult;
