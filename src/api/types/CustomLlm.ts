import * as core from '../../core';
import { CustomLlmApiKey, customLlmApiKey } from './CustomLlmApiKey';
import { CustomLlmAuthConnection, customLlmAuthConnection } from './CustomLlmAuthConnection';
import {
  CustomLlmMtlsAuthConnection,
  customLlmMtlsAuthConnection,
} from './CustomLlmMtlsAuthConnection';
import { CustomLlmapiType, customLlmapiType } from './CustomLlmapiType';
import {
  CustomLlmRequestHeadersValue,
  customLlmRequestHeadersValue,
} from './CustomLlmRequestHeadersValue';

export interface CustomLlm {
  /** The URL of the Chat Completions compatible endpoint */
  url: string;
  /** The model ID to be used if URL serves multiple models */
  modelId?: string;
  /** The API key for authentication. Either a workspace secret reference {'secret_id': '...'} or an environment variable reference {'env_var_label': '...'}. */
  apiKey?: CustomLlmApiKey;
  /** Optional workspace auth connection for authentication. Only auth connections that produce an Authorization Bearer token are supported; Basic auth, mTLS, custom header, and URL secret auth connections are not supported. */
  authConnection?: CustomLlmAuthConnection;
  /** Optional mTLS auth connection. When set, its client certificate is used for the TLS handshake with the LLM endpoint and, when auth_connection is OAuth2 client credentials or OAuth2 JWT, with its token endpoint too. Application auth stays on auth_connection or api_key. auth_connection must then be OAuth2 client credentials, OAuth2 JWT or bearer. */
  mtlsAuthConnection?: CustomLlmMtlsAuthConnection;
  /** Headers that should be included in the request */
  requestHeaders?: Record<string, CustomLlmRequestHeadersValue>;
  /** The API version to use for the request */
  apiVersion?: string;
  apiType?: CustomLlmapiType;
}
/**
 * zurg schema for the CustomLlm model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const customLlm: core.serialization.Schema<any, CustomLlm> = core.serialization.object({
  url: core.serialization.string(),
  modelId: core.serialization.property('model_id', core.serialization.string().optional()),
  apiKey: core.serialization.property(
    'api_key',
    core.serialization.lazy(() => customLlmApiKey).optional(),
  ),
  authConnection: core.serialization.property(
    'auth_connection',
    core.serialization.lazy(() => customLlmAuthConnection).optional(),
  ),
  mtlsAuthConnection: core.serialization.property(
    'mtls_auth_connection',
    core.serialization.lazy(() => customLlmMtlsAuthConnection).optional(),
  ),
  requestHeaders: core.serialization.property(
    'request_headers',
    core.serialization
      .record(
        core.serialization.string(),
        core.serialization.lazy(() => customLlmRequestHeadersValue),
      )
      .optional(),
  ),
  apiVersion: core.serialization.property('api_version', core.serialization.string().optional()),
  apiType: core.serialization.property(
    'api_type',
    core.serialization.lazy(() => customLlmapiType).optional(),
  ),
});
export const customLlmResponse = customLlm;
export const customLlmRequest = customLlm;
