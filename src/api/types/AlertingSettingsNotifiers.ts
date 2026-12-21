import { AlertingSettingsNotifiersItem } from './AlertingSettingsNotifiersItem';

/**
 * Delivery channels for alert lifecycle notifications. Stacked with other layers and deduped by ``webhook_id``, PagerDuty ``connection_id``, or Slack ``(connection_id, channel_id)``.
 */
export type AlertingSettingsNotifiers = AlertingSettingsNotifiersItem[];
