import * as core from '../../core';

export interface BooleanSchema {
  title?: string;
  description?: string;
}
/**
 * zurg schema for the BooleanSchema model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const booleanSchema: core.serialization.Schema<any, BooleanSchema> =
  core.serialization.object({
    title: core.serialization.string().optional(),
    description: core.serialization.string().optional(),
  });
export const booleanSchemaResponse = booleanSchema;
export const booleanSchemaRequest = booleanSchema;
