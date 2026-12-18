import * as core from '../../core';

export type EndCallTriggerAction = {};
/**
 * zurg schema for the EndCallTriggerAction model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const endCallTriggerAction: core.serialization.Schema<any, EndCallTriggerAction> =
  core.serialization.object({});
export const endCallTriggerActionResponse = endCallTriggerAction;
export const endCallTriggerActionRequest = endCallTriggerAction;
