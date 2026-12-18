import * as core from '../../core';
import {
  CreatePrivateKeyJwtRequestAlgorithm,
  createPrivateKeyJwtRequestAlgorithm,
} from './CreatePrivateKeyJwtRequestAlgorithm';

/**
 * Request model for creating Private Key JWT auth connections - inherits common settings and includes sensitive fields
 */
export interface CreatePrivateKeyJwtRequest {
  name: string;
  provider: string;
  /** JWT signing algorithm */
  algorithm?: CreatePrivateKeyJwtRequestAlgorithm;
  /** Key ID (kid) for JWT header - useful for key rotation */
  keyId?: string;
  /** JWT issuer (iss claim) */
  issuer: string;
  /** JWT audience (aud claim) */
  audience: string;
  /** JWT subject (sub claim) */
  subject: string;
  /** Token expiration time in seconds */
  expirationSeconds?: number;
  /** Additional custom claims to include in the JWT */
  extraParams?: Record<string, string>;
  /** Additional JWT header parameters (e.g. x5t). 'alg' and 'kid' are set from algorithm and key_id. */
  extraHeaders?: Record<string, string>;
  secretKey: string;
}
/**
 * zurg schema for the CreatePrivateKeyJwtRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const createPrivateKeyJwtRequest: core.serialization.Schema<
  any,
  CreatePrivateKeyJwtRequest
> = core.serialization.object({
  name: core.serialization.string(),
  provider: core.serialization.string(),
  algorithm: core.serialization.lazy(() => createPrivateKeyJwtRequestAlgorithm).optional(),
  keyId: core.serialization.property('key_id', core.serialization.string().optional()),
  issuer: core.serialization.string(),
  audience: core.serialization.string(),
  subject: core.serialization.string(),
  expirationSeconds: core.serialization.property(
    'expiration_seconds',
    core.serialization.number().optional(),
  ),
  extraParams: core.serialization.property(
    'extra_params',
    core.serialization.record(core.serialization.string(), core.serialization.string()).optional(),
  ),
  extraHeaders: core.serialization.property(
    'extra_headers',
    core.serialization.record(core.serialization.string(), core.serialization.string()).optional(),
  ),
  secretKey: core.serialization.property('secret_key', core.serialization.string()),
});
export const createPrivateKeyJwtRequestResponse = createPrivateKeyJwtRequest;
export const createPrivateKeyJwtRequestRequest = createPrivateKeyJwtRequest;
