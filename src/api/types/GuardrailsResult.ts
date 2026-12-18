import * as core from '../../core';

export interface GuardrailsResult {
  triggered?: boolean;
}
/**
 * zurg schema for the GuardrailsResult model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const guardrailsResult: core.serialization.Schema<any, GuardrailsResult> =
  core.serialization.object({
    triggered: core.serialization.boolean().optional(),
  });
export const guardrailsResultResponse = guardrailsResult;
export const guardrailsResultRequest = guardrailsResult;
