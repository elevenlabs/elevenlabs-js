import * as core from '../../core';

export interface UpdateMtlsAuthRequest {
  provider?: string;
  clientCertificate?: string;
  clientKey?: string;
  caCertificate?: string;
  keyPassphrase?: string;
}
/**
 * zurg schema for the UpdateMtlsAuthRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const updateMtlsAuthRequest: core.serialization.Schema<any, UpdateMtlsAuthRequest> =
  core.serialization.object({
    provider: core.serialization.string().optional(),
    clientCertificate: core.serialization.property(
      'client_certificate',
      core.serialization.string().optional(),
    ),
    clientKey: core.serialization.property('client_key', core.serialization.string().optional()),
    caCertificate: core.serialization.property(
      'ca_certificate',
      core.serialization.string().optional(),
    ),
    keyPassphrase: core.serialization.property(
      'key_passphrase',
      core.serialization.string().optional(),
    ),
  });
export const updateMtlsAuthRequestResponse = updateMtlsAuthRequest;
export const updateMtlsAuthRequestRequest = updateMtlsAuthRequest;
