import * as core from '../../core';

export interface TimeRange {
  startMs: number;
  endMs: number;
}
/**
 * zurg schema for the TimeRange model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const timeRange: core.serialization.Schema<any, TimeRange> = core.serialization.object({
  startMs: core.serialization.property('start_ms', core.serialization.number()),
  endMs: core.serialization.property('end_ms', core.serialization.number()),
});
export const timeRangeResponse = timeRange;
export const timeRangeRequest = timeRange;
