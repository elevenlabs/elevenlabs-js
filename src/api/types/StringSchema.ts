import * as core from '../../core';

export interface StringSchema {
  title?: string;
  description?: string;
  enum?: string[];
}
/**
 * zurg schema for the StringSchema model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const stringSchema: core.serialization.Schema<any, StringSchema> = core.serialization.object(
  {
    title: core.serialization.string().optional(),
    description: core.serialization.string().optional(),
    enum: core.serialization.list(core.serialization.string()).optional(),
  },
);
export const stringSchemaResponse = stringSchema;
export const stringSchemaRequest = stringSchema;
