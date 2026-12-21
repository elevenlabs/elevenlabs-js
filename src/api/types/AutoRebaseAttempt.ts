import * as core from '../../core';
import { AutoRebaseOutcome, autoRebaseOutcome } from './AutoRebaseOutcome';

export interface AutoRebaseAttempt {
  outcome: AutoRebaseOutcome;
  /** Unix seconds when the attempt ran */
  attemptedAt: number;
}
/**
 * zurg schema for the AutoRebaseAttempt model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const autoRebaseAttempt: core.serialization.Schema<any, AutoRebaseAttempt> =
  core.serialization.object({
    outcome: core.serialization.lazy(() => autoRebaseOutcome),
    attemptedAt: core.serialization.property('attempted_at', core.serialization.number()),
  });
export const autoRebaseAttemptResponse = autoRebaseAttempt;
export const autoRebaseAttemptRequest = autoRebaseAttempt;
