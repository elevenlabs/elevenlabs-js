import * as core from '../../core';
import {
  PrivateKeyJwtResponseAlgorithm,
  privateKeyJwtResponseAlgorithm,
} from './PrivateKeyJwtResponseAlgorithm';
import {
  AuthConnectionDependencies,
  authConnectionDependencies,
} from './AuthConnectionDependencies';
import { AuthConnectionStatus, authConnectionStatus } from './AuthConnectionStatus';

/**
 * Response model for Private Key JWT auth connections
 */
export interface PrivateKeyJwtResponse {
  name: string;
  provider: string;
  /** JWT signing algorithm */
  algorithm?: PrivateKeyJwtResponseAlgorithm;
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
  id: string;
  usedBy?: AuthConnectionDependencies;
  /** Single status field shared by every auth type's stored credential.

OAuth values (``REFRESH_FAILED``, ``REVOKED``) are written by the OAuth
token-manager refresh path. ``CREDENTIAL_INVALID`` is written by the
tool execution path when an upstream response matches a credential's
``failure_signatures`` entry (Bearer, Basic auth, etc.). */
  status?: AuthConnectionStatus;
  statusDetail?: string;
  statusUpdatedAt?: string;
}
/**
 * zurg schema for the PrivateKeyJwtResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const privateKeyJwtResponse: core.serialization.Schema<any, PrivateKeyJwtResponse> =
  core.serialization.object({
    name: core.serialization.string(),
    provider: core.serialization.string(),
    algorithm: core.serialization.lazy(() => privateKeyJwtResponseAlgorithm).optional(),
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
      core.serialization
        .record(core.serialization.string(), core.serialization.string())
        .optional(),
    ),
    extraHeaders: core.serialization.property(
      'extra_headers',
      core.serialization
        .record(core.serialization.string(), core.serialization.string())
        .optional(),
    ),
    id: core.serialization.string(),
    usedBy: core.serialization.property(
      'used_by',
      core.serialization.lazy(() => authConnectionDependencies).optional(),
    ),
    status: core.serialization.lazy(() => authConnectionStatus).optional(),
    statusDetail: core.serialization.property(
      'status_detail',
      core.serialization.string().optional(),
    ),
    statusUpdatedAt: core.serialization.property(
      'status_updated_at',
      core.serialization.string().optional(),
    ),
  });
export const privateKeyJwtResponseResponse = privateKeyJwtResponse;
export const privateKeyJwtResponseRequest = privateKeyJwtResponse;
