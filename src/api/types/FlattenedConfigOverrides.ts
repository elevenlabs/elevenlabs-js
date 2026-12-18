import * as core from '../../core';

export interface FlattenedConfigOverrides {
  language?: string;
  firstMessage?: string;
  prompt?: string;
  voiceId?: string;
}
/**
 * zurg schema for the FlattenedConfigOverrides model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const flattenedConfigOverrides: core.serialization.Schema<any, FlattenedConfigOverrides> =
  core.serialization.object({
    language: core.serialization.string().optional(),
    firstMessage: core.serialization.property(
      'first_message',
      core.serialization.string().optional(),
    ),
    prompt: core.serialization.string().optional(),
    voiceId: core.serialization.property('voice_id', core.serialization.string().optional()),
  });
export const flattenedConfigOverridesResponse = flattenedConfigOverrides;
export const flattenedConfigOverridesRequest = flattenedConfigOverrides;
