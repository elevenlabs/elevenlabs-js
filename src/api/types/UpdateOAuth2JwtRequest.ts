import * as core from '../../core';
import {
  UpdateOAuth2JwtRequestAlgorithm,
  updateOAuth2JwtRequestAlgorithm,
} from './UpdateOAuth2JwtRequestAlgorithm';
import {
  UpdateOAuth2JwtRequestTokenResponseField,
  updateOAuth2JwtRequestTokenResponseField,
} from './UpdateOAuth2JwtRequestTokenResponseField';
import {
  UpdateOAuth2JwtRequestJwtUsage,
  updateOAuth2JwtRequestJwtUsage,
} from './UpdateOAuth2JwtRequestJwtUsage';

export interface UpdateOAuth2JwtRequest {
  provider?: string;
  algorithm?: UpdateOAuth2JwtRequestAlgorithm;
  keyId?: string;
  issuer?: string;
  audience?: string;
  subject?: string;
  expirationSeconds?: number;
  extraParams?: Record<string, string>;
  scopes?: string[];
  tokenResponseField?: UpdateOAuth2JwtRequestTokenResponseField;
  jwtUsage?: UpdateOAuth2JwtRequestJwtUsage;
  extraHeaders?: Record<string, string>;
  secretKey?: string;
}
/**
 * zurg schema for the UpdateOAuth2JwtRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const updateOAuth2JwtRequest: core.serialization.Schema<any, UpdateOAuth2JwtRequest> =
  core.serialization.object({
    provider: core.serialization.string().optional(),
    algorithm: core.serialization.lazy(() => updateOAuth2JwtRequestAlgorithm).optional(),
    keyId: core.serialization.property('key_id', core.serialization.string().optional()),
    issuer: core.serialization.string().optional(),
    audience: core.serialization.string().optional(),
    subject: core.serialization.string().optional(),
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
    scopes: core.serialization.list(core.serialization.string()).optional(),
    tokenResponseField: core.serialization.property(
      'token_response_field',
      core.serialization.lazy(() => updateOAuth2JwtRequestTokenResponseField).optional(),
    ),
    jwtUsage: core.serialization.property(
      'jwt_usage',
      core.serialization.lazy(() => updateOAuth2JwtRequestJwtUsage).optional(),
    ),
    extraHeaders: core.serialization.property(
      'extra_headers',
      core.serialization
        .record(core.serialization.string(), core.serialization.string())
        .optional(),
    ),
    secretKey: core.serialization.property('secret_key', core.serialization.string().optional()),
  });
export const updateOAuth2JwtRequestResponse = updateOAuth2JwtRequest;
export const updateOAuth2JwtRequestRequest = updateOAuth2JwtRequest;
