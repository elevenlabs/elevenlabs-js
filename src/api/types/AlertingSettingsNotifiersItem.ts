import * as core from '../../core';
import {
  AlertingWebhookNotifier as _AlertingWebhookNotifier,
  alertingWebhookNotifier,
} from './AlertingWebhookNotifier';
import {
  AlertingIntegrationNotifier as _AlertingIntegrationNotifier,
  alertingIntegrationNotifier,
} from './AlertingIntegrationNotifier';

export type AlertingSettingsNotifiersItem =
  | AlertingSettingsNotifiersItem.Webhook
  | AlertingSettingsNotifiersItem.Integration;

export namespace AlertingSettingsNotifiersItem {
  export interface Webhook extends _AlertingWebhookNotifier {
    type: 'webhook';
  }
  export interface Integration extends _AlertingIntegrationNotifier {
    type: 'integration';
  }
}

export const alertingSettingsNotifiersItem: core.serialization.Schema<
  any,
  AlertingSettingsNotifiersItem
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  webhook: core.serialization.lazyObject(
    () => alertingWebhookNotifier as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  integration: core.serialization.lazyObject(
    () => alertingIntegrationNotifier as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const alertingSettingsNotifiersItemResponse = alertingSettingsNotifiersItem;
export const alertingSettingsNotifiersItemRequest = alertingSettingsNotifiersItem;
