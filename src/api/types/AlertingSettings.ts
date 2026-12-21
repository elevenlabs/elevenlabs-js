import * as core from '../../core';
import {
  AlertingSettingsNotifiersItem,
  alertingSettingsNotifiersItem,
} from './AlertingSettingsNotifiersItem';
import { AlertingMonitorConfig, alertingMonitorConfig } from './AlertingMonitorConfig';

/**
 * Alerting configuration used at both per-agent and per-workspace level.
Cascade order for per-monitor threshold and auto-resolve: agent → workspace →
system default.
 */
export interface AlertingSettings {
  /** Alerting configuration keyed by monitor name. */
  monitorConfigs?: Record<string, AlertingMonitorConfig>;
  /** How many minutes an alert can stay inactive before it is auto-resolved. Unset values fall through to the next layer. */
  autoResolveAfterInactiveMinutes?: number;
  /** Environments whose conversations are monitored, e.g. ``['production']``. The list must include ``production``. Unset values fall through to the next layer; when no layer sets it, every environment is monitored. */
  environments?: string[];
  /** Delivery channels for alert lifecycle notifications. Stacked with other layers and deduped by ``webhook_id``, PagerDuty ``connection_id``, or Slack ``(connection_id, channel_id)``. */
  notifiers?: AlertingSettingsNotifiersItem[];
}
/**
 * zurg schema for the AlertingSettings model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const alertingSettings: core.serialization.Schema<any, AlertingSettings> =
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
      .list(core.serialization.lazy(() => alertingSettingsNotifiersItem))
      .optional(),
  });
export const alertingSettingsResponse = alertingSettings;
export const alertingSettingsRequest = alertingSettings;
