import * as core from '../../core';
import {
  AlertingSettingsResponseNotifiersItem,
  alertingSettingsResponseNotifiersItem,
} from './AlertingSettingsResponseNotifiersItem';
import { AlertingMonitorConfig, alertingMonitorConfig } from './AlertingMonitorConfig';

/**
 * Customer-facing view of alerting settings. Unlike AdminAlertingSettingsResponse,
it has no internal_notifiers field: those are ElevenLabs-internal delivery
channels whose URLs must never be returned outside the admin API.
 */
export interface AlertingSettingsResponse {
  monitorConfigs?: Record<string, AlertingMonitorConfig>;
  autoResolveAfterInactiveMinutes?: number;
  environments?: string[];
  notifiers?: AlertingSettingsResponseNotifiersItem[];
}
/**
 * zurg schema for the AlertingSettingsResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const alertingSettingsResponse_3: core.serialization.Schema<any, AlertingSettingsResponse> =
  core.serialization.object({
    monitorConfigs: core.serialization.property(
      'monitor_configs',
      core.serialization
        .record(
          core.serialization.string(),
          core.serialization.lazy(() => alertingMonitorConfig),
        )
        .optional(),
    ),
    autoResolveAfterInactiveMinutes: core.serialization.property(
      'auto_resolve_after_inactive_minutes',
      core.serialization.number().optional(),
    ),
    environments: core.serialization.list(core.serialization.string()).optional(),
    notifiers: core.serialization
      .list(core.serialization.lazy(() => alertingSettingsResponseNotifiersItem))
      .optional(),
  });
export const alertingSettingsResponseResponse = alertingSettingsResponse_3;
export const alertingSettingsResponseRequest = alertingSettingsResponse_3;
