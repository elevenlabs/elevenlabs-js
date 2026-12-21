import * as core from '../../core';
import { BackgroundSoundSourceType, backgroundSoundSourceType } from './BackgroundSoundSourceType';
import { BackgroundSoundPresetId, backgroundSoundPresetId } from './BackgroundSoundPresetId';

export interface BackgroundSoundConfigWorkflowOverride {
  /** The type of background sound source. */
  sourceType?: BackgroundSoundSourceType;
  /** Identifier for the sound source. */
  sourceId?: BackgroundSoundPresetId;
  /** Volume level for background sound (0.01 to 1.0). */
  volume?: number;
  /** Apply a crossfade at the loop boundary to avoid audible pops when the sound loops. */
  crossfadeLoop?: boolean;
}
/**
 * zurg schema for the BackgroundSoundConfigWorkflowOverride model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const backgroundSoundConfigWorkflowOverride: core.serialization.Schema<
  any,
  BackgroundSoundConfigWorkflowOverride
> = core.serialization.object({
  sourceType: core.serialization.property(
    'source_type',
    core.serialization.lazy(() => backgroundSoundSourceType).optional(),
  ),
  sourceId: core.serialization.property(
    'source_id',
    core.serialization.lazy(() => backgroundSoundPresetId).optional(),
  ),
  volume: core.serialization.number().optional(),
  crossfadeLoop: core.serialization.property(
    'crossfade_loop',
    core.serialization.boolean().optional(),
  ),
});
export const backgroundSoundConfigWorkflowOverrideResponse = backgroundSoundConfigWorkflowOverride;
export const backgroundSoundConfigWorkflowOverrideRequest = backgroundSoundConfigWorkflowOverride;
