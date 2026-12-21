import * as core from '../../core';
import {
  CreateOAuth2JwtRequestAlgorithm,
  createOAuth2JwtRequestAlgorithm,
} from './CreateOAuth2JwtRequestAlgorithm';
import {
  CreateOAuth2JwtRequestTokenResponseField,
  createOAuth2JwtRequestTokenResponseField,
} from './CreateOAuth2JwtRequestTokenResponseField';
import {
  CreateOAuth2JwtRequestJwtUsage,
  createOAuth2JwtRequestJwtUsage,
} from './CreateOAuth2JwtRequestJwtUsage';

/**
 * Request model for creating OAuth2 JWT auth connections - inherits common settings and includes sensitive fields
 */
export interface CreateOAuth2JwtRequest {
  name: string;
  provider: string;
  /** JWT signing algorithm */
  algorithm?: CreateOAuth2JwtRequestAlgorithm;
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
  tokenResponseField?: CreateOAuth2JwtRequestTokenResponseField;
  /** How the JWT is used at the token endpoint. 'authorization_grant' sends it as a jwt-bearer grant. 'client_authentication' sends it as a client_assertion on a client_credentials request, with the subject as client_id and scopes in the request body. */
  jwtUsage?: CreateOAuth2JwtRequestJwtUsage;
  secretKey: string;
}
/**
 * zurg schema for the CreateOAuth2JwtRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const createOAuth2JwtRequest: core.serialization.Schema<any, CreateOAuth2JwtRequest> =
  core.serialization.object({
    name: core.serialization.string(),
    provider: core.serialization.string(),
    algorithm: core.serialization.lazy(() => createOAuth2JwtRequestAlgorithm).optional(),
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
      core.serialization.lazy(() => createOAuth2JwtRequestTokenResponseField).optional(),
    ),
    jwtUsage: core.serialization.property(
      'jwt_usage',
      core.serialization.lazy(() => createOAuth2JwtRequestJwtUsage).optional(),
    ),
    secretKey: core.serialization.property('secret_key', core.serialization.string()),
  });
export const createOAuth2JwtRequestResponse = createOAuth2JwtRequest;
export const createOAuth2JwtRequestRequest = createOAuth2JwtRequest;
