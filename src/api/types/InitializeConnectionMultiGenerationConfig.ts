import * as core from '../../core';

export interface InitializeConnectionMultiGenerationConfig {
  chunkLengthSchedule?: number[];
}
/**
 * zurg schema for the InitializeConnectionMultiGenerationConfig model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const initializeConnectionMultiGenerationConfig: core.serialization.Schema<
  any,
  InitializeConnectionMultiGenerationConfig
> = core.serialization.object({
  chunkLengthSchedule: core.serialization.property(
    'chunk_length_schedule',
    core.serialization.list(core.serialization.number()).optional(),
  ),
});
export const initializeConnectionMultiGenerationConfigResponse =
  initializeConnectionMultiGenerationConfig;
export const initializeConnectionMultiGenerationConfigRequest =
  initializeConnectionMultiGenerationConfig;
