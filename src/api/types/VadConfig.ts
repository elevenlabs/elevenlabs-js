import * as core from '../../core';

export type VadConfig = {};
/**
 * zurg schema for the VadConfig model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const vadConfig: core.serialization.Schema<any, VadConfig> = core.serialization.object({});
export const vadConfigResponse = vadConfig;
export const vadConfigRequest = vadConfig;
