import * as core from '../../core';

export interface GuardrailClassifierVerdict {
  /** Classifier score for the triggered category, from 0 to 1. */
  score: number;
  /** Score at or above which the guardrail triggers. */
  threshold: number;
}
/**
 * zurg schema for the GuardrailClassifierVerdict model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const guardrailClassifierVerdict: core.serialization.Schema<
  any,
  GuardrailClassifierVerdict
> = core.serialization.object({
  score: core.serialization.number(),
  threshold: core.serialization.number(),
});
export const guardrailClassifierVerdictResponse = guardrailClassifierVerdict;
export const guardrailClassifierVerdictRequest = guardrailClassifierVerdict;
