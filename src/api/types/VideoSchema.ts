import * as core from '../../core';

export interface VideoSchema {
  title?: string;
  description?: string;
}
/**
 * zurg schema for the VideoSchema model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const videoSchema: core.serialization.Schema<any, VideoSchema> = core.serialization.object({
  title: core.serialization.string().optional(),
  description: core.serialization.string().optional(),
});
export const videoSchemaResponse = videoSchema;
export const videoSchemaRequest = videoSchema;
