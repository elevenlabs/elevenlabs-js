import * as core from '../../core';

export interface OTelScope {
  name: string;
  version: string;
}
/**
 * zurg schema for the OTelScope model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const oTelScope: core.serialization.Schema<any, OTelScope> = core.serialization.object({
  name: core.serialization.string(),
  version: core.serialization.string(),
});
export const oTelScopeResponse = oTelScope;
export const oTelScopeRequest = oTelScope;
