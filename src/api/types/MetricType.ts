import * as core from '../../core';

export const MetricType = {
  Credits: 'credits',
  TtsCharacters: 'tts_characters',
  MinutesUsed: 'minutes_used',
  RequestCount: 'request_count',
  TtfbAvg: 'ttfb_avg',
  TtfbP95: 'ttfb_p95',
  FiatUnitsSpent: 'fiat_units_spent',
  Concurrency: 'concurrency',
  ConcurrencyAverage: 'concurrency_average',
} as const;

export type MetricType = (typeof MetricType)[keyof typeof MetricType];

export const metricType: core.serialization.Schema<any, MetricType> = core.serialization.enum_([
  'credits',
  'tts_characters',
  'minutes_used',
  'request_count',
  'ttfb_avg',
  'ttfb_p95',
  'fiat_units_spent',
  'concurrency',
  'concurrency_average',
]);
