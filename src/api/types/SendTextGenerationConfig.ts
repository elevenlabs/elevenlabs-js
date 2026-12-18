import * as core from '../../core';

export interface SendTextGenerationConfig {
  chunkLengthSchedule?: number[];
}
/**
 * zurg schema for the SendTextGenerationConfig model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const sendTextGenerationConfig: core.serialization.Schema<any, SendTextGenerationConfig> =
  core.serialization.object({
    chunkLengthSchedule: core.serialization.property(
      'chunk_length_schedule',
      core.serialization.list(core.serialization.number()).optional(),
    ),
  });
export const sendTextGenerationConfigResponse = sendTextGenerationConfig;
export const sendTextGenerationConfigRequest = sendTextGenerationConfig;
