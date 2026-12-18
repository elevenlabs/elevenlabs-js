import * as core from '../../core';

export type OmitSchemaOverride = {};
/**
 * zurg schema for the OmitSchemaOverride model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const omitSchemaOverride: core.serialization.Schema<any, OmitSchemaOverride> =
  core.serialization.object({});
export const omitSchemaOverrideResponse = omitSchemaOverride;
export const omitSchemaOverrideRequest = omitSchemaOverride;
