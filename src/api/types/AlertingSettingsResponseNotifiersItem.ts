import * as core from '../../core';
import {
  AlertingWebhookNotifierResponse as _AlertingWebhookNotifierResponse,
  alertingWebhookNotifierResponse_3,
} from './AlertingWebhookNotifierResponse';
import {
  AlertingIntegrationNotifierResponse as _AlertingIntegrationNotifierResponse,
  alertingIntegrationNotifierResponse_3,
} from './AlertingIntegrationNotifierResponse';

export type AlertingSettingsResponseNotifiersItem =
  | AlertingSettingsResponseNotifiersItem.Webhook
  | AlertingSettingsResponseNotifiersItem.Integration;

export namespace AlertingSettingsResponseNotifiersItem {
  export interface Webhook extends _AlertingWebhookNotifierResponse {
    type: 'webhook';
  }
  export interface Integration extends _AlertingIntegrationNotifierResponse {
    type: 'integration';
  }
}

export const alertingSettingsResponseNotifiersItem: core.serialization.Schema<
  any,
  AlertingSettingsResponseNotifiersItem
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  webhook: core.serialization.lazyObject(
    () => alertingWebhookNotifierResponse_3 as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  integration: core.serialization.lazyObject(
    () =>
      alertingIntegrationNotifierResponse_3 as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const alertingSettingsResponseNotifiersItemResponse = alertingSettingsResponseNotifiersItem;
export const alertingSettingsResponseNotifiersItemRequest = alertingSettingsResponseNotifiersItem;
