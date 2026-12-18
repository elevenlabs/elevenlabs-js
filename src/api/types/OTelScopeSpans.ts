import * as core from '../../core';
import { OTelScope, oTelScope } from './OTelScope';
import { OTelSpan, oTelSpan } from './OTelSpan';

export interface OTelScopeSpans {
  scope: OTelScope;
  spans: OTelSpan[];
}
/**
 * zurg schema for the OTelScopeSpans model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const oTelScopeSpans: core.serialization.Schema<any, OTelScopeSpans> =
  core.serialization.object({
    scope: core.serialization.lazy(() => oTelScope),
    spans: core.serialization.list(core.serialization.lazy(() => oTelSpan)),
  });
export const oTelScopeSpansResponse = oTelScopeSpans;
export const oTelScopeSpansRequest = oTelScopeSpans;
