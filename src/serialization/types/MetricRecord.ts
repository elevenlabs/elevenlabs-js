import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { metricRecordRequest, metricRecordResponse } from '../../api/types/MetricRecord';

export const MetricRecord: core.serialization.Schema<MetricRecord.Raw, ElevenLabs.MetricRecord> =
  metricRecordResponse;

export declare namespace MetricRecord {
  export interface Raw {
    elapsed_time: number;
  }
}
