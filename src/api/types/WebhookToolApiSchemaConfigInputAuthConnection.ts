import * as core from '../../core';
import { AuthConnectionLocator, authConnectionLocator } from './AuthConnectionLocator';
import {
  EnvironmentAuthConnectionLocator,
  environmentAuthConnectionLocator,
} from './EnvironmentAuthConnectionLocator';

/**
 * Optional auth connection to use for authentication with this webhook
 */
export type WebhookToolApiSchemaConfigInputAuthConnection =
  | AuthConnectionLocator
  | EnvironmentAuthConnectionLocator;

export const webhookToolApiSchemaConfigInputAuthConnection: core.serialization.Schema<
  any,
  WebhookToolApiSchemaConfigInputAuthConnection
> = core.serialization.undiscriminatedUnion([
  core.serialization.lazy(() => authConnectionLocator),
  core.serialization.lazy(() => environmentAuthConnectionLocator),
]);
export const webhookToolApiSchemaConfigInputAuthConnectionResponse =
  webhookToolApiSchemaConfigInputAuthConnection;
export const webhookToolApiSchemaConfigInputAuthConnectionRequest =
  webhookToolApiSchemaConfigInputAuthConnection;
