import * as core from '../../core';
import { AuthConnectionLocator, authConnectionLocator } from './AuthConnectionLocator';
import {
  EnvironmentAuthConnectionLocator,
  environmentAuthConnectionLocator,
} from './EnvironmentAuthConnectionLocator';

/**
 * Optional auth connection to use for authentication with this webhook
 */
export type WebhookToolApiSchemaConfigOutputAuthConnection =
  | AuthConnectionLocator
  | EnvironmentAuthConnectionLocator;

export const webhookToolApiSchemaConfigOutputAuthConnection: core.serialization.Schema<
  any,
  WebhookToolApiSchemaConfigOutputAuthConnection
> = core.serialization.undiscriminatedUnion([
  core.serialization.lazy(() => authConnectionLocator),
  core.serialization.lazy(() => environmentAuthConnectionLocator),
]);
export const webhookToolApiSchemaConfigOutputAuthConnectionResponse =
  webhookToolApiSchemaConfigOutputAuthConnection;
export const webhookToolApiSchemaConfigOutputAuthConnectionRequest =
  webhookToolApiSchemaConfigOutputAuthConnection;
