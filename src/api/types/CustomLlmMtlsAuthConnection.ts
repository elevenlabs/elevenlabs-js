import * as core from '../../core';
import { AuthConnectionLocator, authConnectionLocator } from './AuthConnectionLocator';
import {
  EnvironmentAuthConnectionLocator,
  environmentAuthConnectionLocator,
} from './EnvironmentAuthConnectionLocator';

/**
 * Optional mTLS auth connection. When set, its client certificate is used for the TLS handshake with the LLM endpoint and, when auth_connection is OAuth2 client credentials or OAuth2 JWT, with its token endpoint too. Application auth stays on auth_connection or api_key. auth_connection must then be OAuth2 client credentials, OAuth2 JWT or bearer.
 */
export type CustomLlmMtlsAuthConnection = AuthConnectionLocator | EnvironmentAuthConnectionLocator;

export const customLlmMtlsAuthConnection: core.serialization.Schema<
  any,
  CustomLlmMtlsAuthConnection
> = core.serialization.undiscriminatedUnion([
  core.serialization.lazy(() => authConnectionLocator),
  core.serialization.lazy(() => environmentAuthConnectionLocator),
]);
export const customLlmMtlsAuthConnectionResponse = customLlmMtlsAuthConnection;
export const customLlmMtlsAuthConnectionRequest = customLlmMtlsAuthConnection;
