import * as core from '../../core';

export interface VoiceSchema {
  title?: string;
  description?: string;
}
/**
 * zurg schema for the VoiceSchema model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const voiceSchema: core.serialization.Schema<any, VoiceSchema> = core.serialization.object({
  title: core.serialization.string().optional(),
  description: core.serialization.string().optional(),
});
export const voiceSchemaResponse = voiceSchema;
export const voiceSchemaRequest = voiceSchema;
