import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  alertingWebhookSecretHeaderValueRequest,
  alertingWebhookSecretHeaderValueResponse,
} from '../../api/types/AlertingWebhookSecretHeaderValue';

export const AlertingWebhookSecretHeaderValue: core.serialization.Schema<
  AlertingWebhookSecretHeaderValue.Raw,
  ElevenLabs.AlertingWebhookSecretHeaderValue
> = alertingWebhookSecretHeaderValueResponse;

export declare namespace AlertingWebhookSecretHeaderValue {
  export interface Raw {
    encrypted_value: string;
    nonce: string;
  }
}
