import * as core from '../../core';

/**
 * Context for sound effect clips.
 */
export interface SfxSourceContext {
  soundGenerationHistoryItemId?: string;
  text?: string;
  generationConfig?: Record<string, unknown>;
}
/**
 * zurg schema for the SfxSourceContext model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const sfxSourceContext: core.serialization.Schema<any, SfxSourceContext> =
  core.serialization.object({
    soundGenerationHistoryItemId: core.serialization.property(
      'sound_generation_history_item_id',
      core.serialization.string().optional(),
    ),
    text: core.serialization.string().optional(),
    generationConfig: core.serialization.property(
      'generation_config',
      core.serialization
        .record(core.serialization.string(), core.serialization.unknown())
        .optional(),
    ),
  });
export const sfxSourceContextResponse = sfxSourceContext;
export const sfxSourceContextRequest = sfxSourceContext;
