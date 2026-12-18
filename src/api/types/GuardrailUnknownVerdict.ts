import * as core from '../../core';

export type GuardrailUnknownVerdict = {};
/**
 * zurg schema for the GuardrailUnknownVerdict model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const guardrailUnknownVerdict: core.serialization.Schema<any, GuardrailUnknownVerdict> =
  core.serialization.object({});
export const guardrailUnknownVerdictResponse = guardrailUnknownVerdict;
export const guardrailUnknownVerdictRequest = guardrailUnknownVerdict;
