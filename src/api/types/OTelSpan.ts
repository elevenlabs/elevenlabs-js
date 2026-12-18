import * as core from '../../core';
import { OTelAttribute, oTelAttribute } from './OTelAttribute';
import { OTelStatus, oTelStatus } from './OTelStatus';

export interface OTelSpan {
  traceId: string;
  spanId: string;
  parentSpanId?: string;
  name: string;
  kind: number;
  startTimeUnixNano: string;
  endTimeUnixNano: string;
  attributes: OTelAttribute[];
  status: OTelStatus;
}
/**
 * zurg schema for the OTelSpan model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const oTelSpan: core.serialization.Schema<any, OTelSpan> = core.serialization.object({
  traceId: core.serialization.string(),
  spanId: core.serialization.string(),
  parentSpanId: core.serialization.string().optional(),
  name: core.serialization.string(),
  kind: core.serialization.number(),
  startTimeUnixNano: core.serialization.string(),
  endTimeUnixNano: core.serialization.string(),
  attributes: core.serialization.list(core.serialization.lazy(() => oTelAttribute)),
  status: core.serialization.lazy(() => oTelStatus),
});
export const oTelSpanResponse = oTelSpan;
export const oTelSpanRequest = oTelSpan;
