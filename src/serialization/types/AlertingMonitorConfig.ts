import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  alertingMonitorConfigRequest,
  alertingMonitorConfigResponse,
} from '../../api/types/AlertingMonitorConfig';

export const AlertingMonitorConfig: core.serialization.Schema<
  AlertingMonitorConfig.Raw,
  ElevenLabs.AlertingMonitorConfig
> = alertingMonitorConfigResponse;

export declare namespace AlertingMonitorConfig {
  export interface Raw {
    enabled?: boolean | null;
    threshold?: number | null;
    relative_increase_threshold?: number | null;
    min_failure_count?: number | null;
    min_history_bucket_count?: number | null;
    min_sample_count?: number | null;
    suspect_trigger_threshold?: number | null;
    auto_resolve_after_inactive_minutes?: number | null;
  }
}
