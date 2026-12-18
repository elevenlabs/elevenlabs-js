import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  webhookToolApiSchemaConfigOutputAuthConnectionRequest,
  webhookToolApiSchemaConfigOutputAuthConnectionResponse,
} from '../../api/types/WebhookToolApiSchemaConfigOutputAuthConnection';
import type { AuthConnectionLocator } from './AuthConnectionLocator';
import type { EnvironmentAuthConnectionLocator } from './EnvironmentAuthConnectionLocator';

export const WebhookToolApiSchemaConfigOutputAuthConnection: core.serialization.Schema<
  WebhookToolApiSchemaConfigOutputAuthConnection.Raw,
  ElevenLabs.WebhookToolApiSchemaConfigOutputAuthConnection
> = webhookToolApiSchemaConfigOutputAuthConnectionResponse;

export declare namespace WebhookToolApiSchemaConfigOutputAuthConnection {
  export type Raw = AuthConnectionLocator.Raw | EnvironmentAuthConnectionLocator.Raw;
}
