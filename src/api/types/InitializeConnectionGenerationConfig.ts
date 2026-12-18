import * as core from '../../core';

export interface InitializeConnectionGenerationConfig {
  chunkLengthSchedule?: number[];
}
/**
 * zurg schema for the InitializeConnectionGenerationConfig model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const initializeConnectionGenerationConfig: core.serialization.Schema<
  any,
  InitializeConnectionGenerationConfig
> = core.serialization.object({
  chunkLengthSchedule: core.serialization.property(
    'chunk_length_schedule',
    core.serialization.list(core.serialization.number()).optional(),
  ),
});
export const initializeConnectionGenerationConfigResponse = initializeConnectionGenerationConfig;
export const initializeConnectionGenerationConfigRequest = initializeConnectionGenerationConfig;
