import * as core from '../../core';

export const UsageAggregationInterval = {
  Hour: 'hour',
  Day: 'day',
  Week: 'week',
  Month: 'month',
  Cumulative: 'cumulative',
} as const;

export type UsageAggregationInterval =
  (typeof UsageAggregationInterval)[keyof typeof UsageAggregationInterval];

export const usageAggregationInterval: core.serialization.Schema<any, UsageAggregationInterval> =
  core.serialization.enum_(['hour', 'day', 'week', 'month', 'cumulative']);
