import * as core from '../../core';

export interface AlertingMonitorConfig {
  /** Whether this monitor is enabled and can notify */
  enabled?: boolean;
  /** Failure rate threshold at which this monitor can notify. */
  threshold?: number;
  /** Relative increase over the trailing baseline at which this monitor can notify (0.2 = 20% above baseline, 0 = any failure). For conversation_volume_drop it is the share of the usual volume that must be missing, between 0.1 and 0.9 (0.5 = half). */
  relativeIncreaseThreshold?: number;
  /** Minimum failures in the window before this monitor can fire. */
  minFailureCount?: number;
  /** Minimum trailing buckets with traffic before spike detection can fire. */
  minHistoryBucketCount?: number;
  /** Minimum samples in the window before this monitor can fire. */
  minSampleCount?: number;
  /** How many suspect buckets within the lookback window are required to promote a suspect to an alert. */
  suspectTriggerThreshold?: number;
  /** How many minutes an alert can stay inactive before it is auto-resolved. */
  autoResolveAfterInactiveMinutes?: number;
}
/**
 * zurg schema for the AlertingMonitorConfig model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const alertingMonitorConfig: core.serialization.Schema<any, AlertingMonitorConfig> =
  core.serialization.object({
    enabled: core.serialization.boolean().optional(),
    threshold: core.serialization.number().optional(),
    relativeIncreaseThreshold: core.serialization.property(
      'relative_increase_threshold',
      core.serialization.number().optional(),
    ),
    minFailureCount: core.serialization.property(
      'min_failure_count',
      core.serialization.number().optional(),
    ),
    minHistoryBucketCount: core.serialization.property(
      'min_history_bucket_count',
      core.serialization.number().optional(),
    ),
    minSampleCount: core.serialization.property(
      'min_sample_count',
      core.serialization.number().optional(),
    ),
    suspectTriggerThreshold: core.serialization.property(
      'suspect_trigger_threshold',
      core.serialization.number().optional(),
    ),
    autoResolveAfterInactiveMinutes: core.serialization.property(
      'auto_resolve_after_inactive_minutes',
      core.serialization.number().optional(),
    ),
  });
export const alertingMonitorConfigResponse = alertingMonitorConfig;
export const alertingMonitorConfigRequest = alertingMonitorConfig;
