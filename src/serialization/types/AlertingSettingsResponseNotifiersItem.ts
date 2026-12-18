import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  alertingSettingsResponseNotifiersItemRequest,
  alertingSettingsResponseNotifiersItemResponse,
} from '../../api/types/AlertingSettingsResponseNotifiersItem';
import type { AlertingIntegrationNotifierResponse as _AlertingIntegrationNotifierResponse } from './AlertingIntegrationNotifierResponse';
import type { AlertingWebhookNotifierResponse as _AlertingWebhookNotifierResponse } from './AlertingWebhookNotifierResponse';

export const AlertingSettingsResponseNotifiersItem: core.serialization.Schema<
  AlertingSettingsResponseNotifiersItem.Raw,
  ElevenLabs.AlertingSettingsResponseNotifiersItem
> = alertingSettingsResponseNotifiersItemResponse;

export declare namespace AlertingSettingsResponseNotifiersItem {
  export type Raw =
    | AlertingSettingsResponseNotifiersItem.Webhook
    | AlertingSettingsResponseNotifiersItem.Integration;

  export interface Webhook extends _AlertingWebhookNotifierResponse.Raw {
    type: 'webhook';
  }
  export interface Integration extends _AlertingIntegrationNotifierResponse.Raw {
    type: 'integration';
  }
}
