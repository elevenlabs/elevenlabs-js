import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { metricType } from '../../api/types/MetricType';

export const MetricType: core.serialization.Schema<MetricType.Raw, ElevenLabs.MetricType> =
  metricType;

export declare namespace MetricType {
  export type Raw =
    | 'credits'
    | 'tts_characters'
    | 'minutes_used'
    | 'request_count'
    | 'ttfb_avg'
    | 'ttfb_p95'
    | 'fiat_units_spent'
    | 'concurrency'
    | 'concurrency_average';
}
