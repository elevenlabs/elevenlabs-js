import * as core from '../../core';
import { MergeProposalCloseReason, mergeProposalCloseReason } from './MergeProposalCloseReason';

export interface ClosedOutcome {
  reason: MergeProposalCloseReason;
  at: number;
  byUserId?: string;
}
/**
 * zurg schema for the ClosedOutcome model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const closedOutcome: core.serialization.Schema<any, ClosedOutcome> =
  core.serialization.object({
    reason: core.serialization.lazy(() => mergeProposalCloseReason),
    at: core.serialization.number(),
    byUserId: core.serialization.property('by_user_id', core.serialization.string().optional()),
  });
export const closedOutcomeResponse = closedOutcome;
export const closedOutcomeRequest = closedOutcome;
