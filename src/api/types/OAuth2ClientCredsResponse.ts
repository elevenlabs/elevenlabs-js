import * as core from '../../core';
import {
  AuthConnectionDependencies,
  authConnectionDependencies,
} from './AuthConnectionDependencies';
import { AuthConnectionStatus, authConnectionStatus } from './AuthConnectionStatus';

/**
 * Response model for oauth2 client creds
 */
export interface OAuth2ClientCredsResponse {
  name: string;
  provider: string;
  clientId: string;
  tokenUrl: string;
  scopes?: string[];
  extraParams?: Record<string, string>;
  /** If True, send client credentials in Authorization header as Basic Auth instead of request body */
  basicAuthInHeader?: boolean;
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
  /** Custom headers configured for OAuth2 token requests */
  customHeaders?: Record<string, string>;
}
/**
 * zurg schema for the OAuth2ClientCredsResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const oAuth2ClientCredsResponse: core.serialization.Schema<any, OAuth2ClientCredsResponse> =
  core.serialization.object({
    name: core.serialization.string(),
    provider: core.serialization.string(),
    clientId: core.serialization.property('client_id', core.serialization.string()),
    tokenUrl: core.serialization.property('token_url', core.serialization.string()),
    scopes: core.serialization.list(core.serialization.string()).optional(),
    extraParams: core.serialization.property(
      'extra_params',
      core.serialization
        .record(core.serialization.string(), core.serialization.string())
        .optional(),
    ),
    basicAuthInHeader: core.serialization.property(
      'basic_auth_in_header',
      core.serialization.boolean().optional(),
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
    customHeaders: core.serialization.property(
      'custom_headers',
      core.serialization
        .record(core.serialization.string(), core.serialization.string())
        .optional(),
    ),
  });
export const oAuth2ClientCredsResponseResponse = oAuth2ClientCredsResponse;
export const oAuth2ClientCredsResponseRequest = oAuth2ClientCredsResponse;
