import * as core from '../../core';

export interface ImageSchema {
  title?: string;
  description?: string;
}
/**
 * zurg schema for the ImageSchema model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const imageSchema: core.serialization.Schema<any, ImageSchema> = core.serialization.object({
  title: core.serialization.string().optional(),
  description: core.serialization.string().optional(),
});
export const imageSchemaResponse = imageSchema;
export const imageSchemaRequest = imageSchema;
