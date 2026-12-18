import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  alertingSettingsRequest,
  alertingSettingsResponse,
} from '../../api/types/AlertingSettings';
import type { AlertingMonitorConfig } from './AlertingMonitorConfig';
import type { AlertingSettingsNotifiersItem } from './AlertingSettingsNotifiersItem';

export const AlertingSettings: core.serialization.Schema<
  AlertingSettings.Raw,
  ElevenLabs.AlertingSettings
> = alertingSettingsResponse;

export declare namespace AlertingSettings {
  export interface Raw {
    monitor_configs?: Record<string, AlertingMonitorConfig.Raw> | null;
    auto_resolve_after_inactive_minutes?: number | null;
    environments?: string[] | null;
    notifiers?: AlertingSettingsNotifiersItem.Raw[] | null;
  }
}
