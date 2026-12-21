import * as core from '../../core';

export interface GuardrailLlmVerdict {
  /** The LLM's explanation for its decision. */
  rationale: string;
}
/**
 * zurg schema for the GuardrailLlmVerdict model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const guardrailLlmVerdict: core.serialization.Schema<any, GuardrailLlmVerdict> =
  core.serialization.object({
    rationale: core.serialization.string(),
  });
export const guardrailLlmVerdictResponse = guardrailLlmVerdict;
export const guardrailLlmVerdictRequest = guardrailLlmVerdict;
