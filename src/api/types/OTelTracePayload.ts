import * as core from '../../core';
import { OTelResourceSpans, oTelResourceSpans } from './OTelResourceSpans';

export interface OTelTracePayload {
  resourceSpans: OTelResourceSpans[];
}
/**
 * zurg schema for the OTelTracePayload model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const oTelTracePayload: core.serialization.Schema<any, OTelTracePayload> =
  core.serialization.object({
    resourceSpans: core.serialization.list(core.serialization.lazy(() => oTelResourceSpans)),
  });
export const oTelTracePayloadResponse = oTelTracePayload;
export const oTelTracePayloadRequest = oTelTracePayload;
