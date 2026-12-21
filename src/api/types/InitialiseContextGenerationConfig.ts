import * as core from '../../core';

export interface InitialiseContextGenerationConfig {
  chunkLengthSchedule?: number[];
}
/**
 * zurg schema for the InitialiseContextGenerationConfig model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const initialiseContextGenerationConfig: core.serialization.Schema<
  any,
  InitialiseContextGenerationConfig
> = core.serialization.object({
  chunkLengthSchedule: core.serialization.property(
    'chunk_length_schedule',
    core.serialization.list(core.serialization.number()).optional(),
  ),
});
export const initialiseContextGenerationConfigResponse = initialiseContextGenerationConfig;
export const initialiseContextGenerationConfigRequest = initialiseContextGenerationConfig;
