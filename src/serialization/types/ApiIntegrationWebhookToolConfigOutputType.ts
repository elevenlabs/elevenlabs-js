import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { apiIntegrationWebhookToolConfigOutputType } from '../../api/types/ApiIntegrationWebhookToolConfigOutputType';

export const ApiIntegrationWebhookToolConfigOutputType: core.serialization.Schema<
  ApiIntegrationWebhookToolConfigOutputType.Raw,
  ElevenLabs.ApiIntegrationWebhookToolConfigOutputType
> = apiIntegrationWebhookToolConfigOutputType;

export declare namespace ApiIntegrationWebhookToolConfigOutputType {
  export type Raw = 'api_integration_webhook';
}
