import * as core from '../../core';

/**
 * Request model for creating mTLS auth connections.
 */
export interface CreateMtlsAuthRequest {
  name: string;
  provider: string;
  clientCertificate: string;
  clientKey: string;
  caCertificate?: string;
  keyPassphrase?: string;
}
/**
 * zurg schema for the CreateMtlsAuthRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const createMtlsAuthRequest: core.serialization.Schema<any, CreateMtlsAuthRequest> =
  core.serialization.object({
    name: core.serialization.string(),
    provider: core.serialization.string(),
    clientCertificate: core.serialization.property(
      'client_certificate',
      core.serialization.string(),
    ),
    clientKey: core.serialization.property('client_key', core.serialization.string()),
    caCertificate: core.serialization.property(
      'ca_certificate',
      core.serialization.string().optional(),
    ),
    keyPassphrase: core.serialization.property(
      'key_passphrase',
      core.serialization.string().optional(),
    ),
  });
export const createMtlsAuthRequestResponse = createMtlsAuthRequest;
export const createMtlsAuthRequestRequest = createMtlsAuthRequest;
