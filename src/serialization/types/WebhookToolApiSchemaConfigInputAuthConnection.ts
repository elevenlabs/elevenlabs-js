import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  webhookToolApiSchemaConfigInputAuthConnectionRequest,
  webhookToolApiSchemaConfigInputAuthConnectionResponse,
} from '../../api/types/WebhookToolApiSchemaConfigInputAuthConnection';
import type { AuthConnectionLocator } from './AuthConnectionLocator';
import type { EnvironmentAuthConnectionLocator } from './EnvironmentAuthConnectionLocator';

export const WebhookToolApiSchemaConfigInputAuthConnection: core.serialization.Schema<
  WebhookToolApiSchemaConfigInputAuthConnection.Raw,
  ElevenLabs.WebhookToolApiSchemaConfigInputAuthConnection
> = webhookToolApiSchemaConfigInputAuthConnectionResponse;

export declare namespace WebhookToolApiSchemaConfigInputAuthConnection {
  export type Raw = AuthConnectionLocator.Raw | EnvironmentAuthConnectionLocator.Raw;
}
