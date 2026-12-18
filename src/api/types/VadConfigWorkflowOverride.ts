import * as core from '../../core';

export type VadConfigWorkflowOverride = {};
/**
 * zurg schema for the VadConfigWorkflowOverride model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const vadConfigWorkflowOverride: core.serialization.Schema<any, VadConfigWorkflowOverride> =
  core.serialization.object({});
export const vadConfigWorkflowOverrideResponse = vadConfigWorkflowOverride;
export const vadConfigWorkflowOverrideRequest = vadConfigWorkflowOverride;
