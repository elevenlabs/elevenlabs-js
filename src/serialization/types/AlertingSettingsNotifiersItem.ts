import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  alertingSettingsNotifiersItemRequest,
  alertingSettingsNotifiersItemResponse,
} from '../../api/types/AlertingSettingsNotifiersItem';
import type { AlertingIntegrationNotifier as _AlertingIntegrationNotifier } from './AlertingIntegrationNotifier';
import type { AlertingWebhookNotifier as _AlertingWebhookNotifier } from './AlertingWebhookNotifier';

export const AlertingSettingsNotifiersItem: core.serialization.Schema<
  AlertingSettingsNotifiersItem.Raw,
  ElevenLabs.AlertingSettingsNotifiersItem
> = alertingSettingsNotifiersItemResponse;

export declare namespace AlertingSettingsNotifiersItem {
  export type Raw =
    | AlertingSettingsNotifiersItem.Webhook
    | AlertingSettingsNotifiersItem.Integration;

  export interface Webhook extends _AlertingWebhookNotifier.Raw {
    type: 'webhook';
  }
  export interface Integration extends _AlertingIntegrationNotifier.Raw {
    type: 'integration';
  }
}
