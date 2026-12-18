import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { usageAggregationInterval } from '../../api/types/UsageAggregationInterval';

export const UsageAggregationInterval: core.serialization.Schema<
  UsageAggregationInterval.Raw,
  ElevenLabs.UsageAggregationInterval
> = usageAggregationInterval;

export declare namespace UsageAggregationInterval {
  export type Raw = 'hour' | 'day' | 'week' | 'month' | 'cumulative';
}
