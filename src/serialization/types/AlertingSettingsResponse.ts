import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  alertingSettingsResponseRequest,
  alertingSettingsResponseResponse,
} from '../../api/types/AlertingSettingsResponse';
import type { AlertingMonitorConfig } from './AlertingMonitorConfig';
import type { AlertingSettingsResponseNotifiersItem } from './AlertingSettingsResponseNotifiersItem';

export const AlertingSettingsResponse: core.serialization.Schema<
  AlertingSettingsResponse.Raw,
  ElevenLabs.AlertingSettingsResponse
> = alertingSettingsResponseResponse;

export declare namespace AlertingSettingsResponse {
  export interface Raw {
    monitor_configs?: Record<string, AlertingMonitorConfig.Raw> | null;
    auto_resolve_after_inactive_minutes?: number | null;
    environments?: string[] | null;
    notifiers?: AlertingSettingsResponseNotifiersItem.Raw[] | null;
  }
}
