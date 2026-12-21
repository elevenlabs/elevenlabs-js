import * as core from '../../core';

export interface MetricRecord {
  elapsedTime: number;
}
/**
 * zurg schema for the MetricRecord model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const metricRecord: core.serialization.Schema<any, MetricRecord> = core.serialization.object(
  {
    elapsedTime: core.serialization.property('elapsed_time', core.serialization.number()),
  },
);
export const metricRecordResponse = metricRecord;
export const metricRecordRequest = metricRecord;
