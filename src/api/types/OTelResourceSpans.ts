import * as core from '../../core';
import { OTelResource, oTelResource } from './OTelResource';
import { OTelScopeSpans, oTelScopeSpans } from './OTelScopeSpans';

export interface OTelResourceSpans {
  resource: OTelResource;
  scopeSpans: OTelScopeSpans[];
}
/**
 * zurg schema for the OTelResourceSpans model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const oTelResourceSpans: core.serialization.Schema<any, OTelResourceSpans> =
  core.serialization.object({
    resource: core.serialization.lazy(() => oTelResource),
    scopeSpans: core.serialization.list(core.serialization.lazy(() => oTelScopeSpans)),
  });
export const oTelResourceSpansResponse = oTelResourceSpans;
export const oTelResourceSpansRequest = oTelResourceSpans;
