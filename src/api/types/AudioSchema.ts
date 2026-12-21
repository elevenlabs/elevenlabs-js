import * as core from '../../core';

export interface AudioSchema {
  title?: string;
  description?: string;
}
/**
 * zurg schema for the AudioSchema model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const audioSchema: core.serialization.Schema<any, AudioSchema> = core.serialization.object({
  title: core.serialization.string().optional(),
  description: core.serialization.string().optional(),
});
export const audioSchemaResponse = audioSchema;
export const audioSchemaRequest = audioSchema;
