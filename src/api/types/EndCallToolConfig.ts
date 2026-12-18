import * as core from '../../core';

export type EndCallToolConfig = {};
/**
 * zurg schema for the EndCallToolConfig model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const endCallToolConfig: core.serialization.Schema<any, EndCallToolConfig> =
  core.serialization.object({});
export const endCallToolConfigResponse = endCallToolConfig;
export const endCallToolConfigRequest = endCallToolConfig;
