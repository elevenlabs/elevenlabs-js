import * as core from '../../core';
import {
  OAuth2JwtResponseAlgorithm,
  oAuth2JwtResponseAlgorithm,
} from './OAuth2JwtResponseAlgorithm';
import {
  OAuth2JwtResponseTokenResponseField,
  oAuth2JwtResponseTokenResponseField,
} from './OAuth2JwtResponseTokenResponseField';
import { OAuth2JwtResponseJwtUsage, oAuth2JwtResponseJwtUsage } from './OAuth2JwtResponseJwtUsage';
import {
  AuthConnectionDependencies,
  authConnectionDependencies,
} from './AuthConnectionDependencies';
import { AuthConnectionStatus, authConnectionStatus } from './AuthConnectionStatus';

/**
 * Response model for OAuth2 JWT auth connections
 */
export interface OAuth2JwtResponse {
  name: string;
  provider: string;
  /** JWT signing algorithm */
  algorithm?: OAuth2JwtResponseAlgorithm;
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
  /** Token endpoint URL for exchanging JWT for access token */
  tokenUrl: string;
  /** OAuth2 scopes to request when exchanging JWT for access token */
  scopes?: string[];
  /** Token field to extract from the token endpoint response. */
  tokenResponseField?: OAuth2JwtResponseTokenResponseField;
  /** How the JWT is used at the token endpoint. 'authorization_grant' sends it as a jwt-bearer grant. 'client_authentication' sends it as a client_assertion on a client_credentials request, with the subject as client_id and scopes in the request body. */
  jwtUsage?: OAuth2JwtResponseJwtUsage;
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
 * zurg schema for the OAuth2JwtResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const oAuth2JwtResponse: core.serialization.Schema<any, OAuth2JwtResponse> =
  core.serialization.object({
    name: core.serialization.string(),
    provider: core.serialization.string(),
    algorithm: core.serialization.lazy(() => oAuth2JwtResponseAlgorithm).optional(),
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
    tokenUrl: core.serialization.property('token_url', core.serialization.string()),
    scopes: core.serialization.list(core.serialization.string()).optional(),
    tokenResponseField: core.serialization.property(
      'token_response_field',
      core.serialization.lazy(() => oAuth2JwtResponseTokenResponseField).optional(),
    ),
    jwtUsage: core.serialization.property(
      'jwt_usage',
      core.serialization.lazy(() => oAuth2JwtResponseJwtUsage).optional(),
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
export const oAuth2JwtResponseResponse = oAuth2JwtResponse;
export const oAuth2JwtResponseRequest = oAuth2JwtResponse;
