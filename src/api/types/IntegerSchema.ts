import * as core from '../../core';

export interface IntegerSchema {
  title?: string;
  description?: string;
}
/**
 * zurg schema for the IntegerSchema model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const integerSchema: core.serialization.Schema<any, IntegerSchema> =
  core.serialization.object({
    title: core.serialization.string().optional(),
    description: core.serialization.string().optional(),
  });
export const integerSchemaResponse = integerSchema;
export const integerSchemaRequest = integerSchema;
