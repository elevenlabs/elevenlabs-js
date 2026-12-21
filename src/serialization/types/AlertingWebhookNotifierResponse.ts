import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  alertingWebhookNotifierResponseRequest,
  alertingWebhookNotifierResponseResponse,
} from '../../api/types/AlertingWebhookNotifierResponse';

export const AlertingWebhookNotifierResponse: core.serialization.Schema<
  AlertingWebhookNotifierResponse.Raw,
  ElevenLabs.AlertingWebhookNotifierResponse
> = alertingWebhookNotifierResponseResponse;

export declare namespace AlertingWebhookNotifierResponse {
  export interface Raw {
    webhook_id: string;
  }
}
