import * as core from '../../core';

export interface NumberSchema {
  title?: string;
  description?: string;
  enum?: number[];
}
/**
 * zurg schema for the NumberSchema model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const numberSchema: core.serialization.Schema<any, NumberSchema> = core.serialization.object(
  {
    title: core.serialization.string().optional(),
    description: core.serialization.string().optional(),
    enum: core.serialization.list(core.serialization.number()).optional(),
  },
);
export const numberSchemaResponse = numberSchema;
export const numberSchemaRequest = numberSchema;
