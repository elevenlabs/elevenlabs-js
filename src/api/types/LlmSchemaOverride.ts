import * as core from '../../core';

export interface LlmSchemaOverride {
  /** Prompt override for the LLM. If not provided, the original schema description is used. */
  prompt?: string;
}
/**
 * zurg schema for the LlmSchemaOverride model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const llmSchemaOverride: core.serialization.Schema<any, LlmSchemaOverride> =
  core.serialization.object({
    prompt: core.serialization.string().optional(),
  });
export const llmSchemaOverrideResponse = llmSchemaOverride;
export const llmSchemaOverrideRequest = llmSchemaOverride;
