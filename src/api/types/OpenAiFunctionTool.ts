import * as core from '../../core';

export interface OpenAiFunctionTool {
  name: string;
  description?: string;
  parameters?: Record<string, unknown>;
  /** ElevenLabs extension: seconds to wait for this function's output before the call times out. Between 1 and 120, or -1 to wait indefinitely. Defaults to 20. */
  responseTimeoutSecs?: number;
}
/**
 * zurg schema for the OpenAiFunctionTool model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const openAiFunctionTool: core.serialization.Schema<any, OpenAiFunctionTool> =
  core.serialization.object({
    name: core.serialization.string(),
    description: core.serialization.string().optional(),
    parameters: core.serialization
      .record(core.serialization.string(), core.serialization.unknown())
      .optional(),
    responseTimeoutSecs: core.serialization.property(
      'response_timeout_secs',
      core.serialization.number().optional(),
    ),
  });
export const openAiFunctionToolResponse = openAiFunctionTool;
export const openAiFunctionToolRequest = openAiFunctionTool;
