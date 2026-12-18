import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  alertingWebhookNotifierRequest,
  alertingWebhookNotifierResponse,
} from '../../api/types/AlertingWebhookNotifier';

export const AlertingWebhookNotifier: core.serialization.Schema<
  AlertingWebhookNotifier.Raw,
  ElevenLabs.AlertingWebhookNotifier
> = alertingWebhookNotifierResponse;

export declare namespace AlertingWebhookNotifier {
  export interface Raw {
    webhook_id: string;
  }
}
