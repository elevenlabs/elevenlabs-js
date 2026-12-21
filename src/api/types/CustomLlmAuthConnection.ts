import * as core from '../../core';
import { AuthConnectionLocator, authConnectionLocator } from './AuthConnectionLocator';
import {
  EnvironmentAuthConnectionLocator,
  environmentAuthConnectionLocator,
} from './EnvironmentAuthConnectionLocator';

/**
 * Optional workspace auth connection for authentication. Only auth connections that produce an Authorization Bearer token are supported; Basic auth, mTLS, custom header, and URL secret auth connections are not supported.
 */
export type CustomLlmAuthConnection = AuthConnectionLocator | EnvironmentAuthConnectionLocator;

export const customLlmAuthConnection: core.serialization.Schema<any, CustomLlmAuthConnection> =
  core.serialization.undiscriminatedUnion([
    core.serialization.lazy(() => authConnectionLocator),
    core.serialization.lazy(() => environmentAuthConnectionLocator),
  ]);
export const customLlmAuthConnectionResponse = customLlmAuthConnection;
export const customLlmAuthConnectionRequest = customLlmAuthConnection;
