import * as core from '../../core';
import {
  ApiIntegrationOAuth2AuthCodeResponseScopeSeparator,
  apiIntegrationOAuth2AuthCodeResponseScopeSeparator,
} from './ApiIntegrationOAuth2AuthCodeResponseScopeSeparator';
import {
  AuthConnectionDependencies,
  authConnectionDependencies,
} from './AuthConnectionDependencies';
import { AuthConnectionStatus, authConnectionStatus } from './AuthConnectionStatus';

/**
 * Response model for integration-managed OAuth2 Auth Code auth connections
 */
export interface ApiIntegrationOAuth2AuthCodeResponse {
  name: string;
  provider: string;
  tokenUrl: string;
  scopes?: string[];
  /** Separator for scopes */
  scopeSeparator?: ApiIntegrationOAuth2AuthCodeResponseScopeSeparator;
  /** ISO 8601 timestamp of when the access token expires */
  expiresAt: string;
  integrationId: string;
  credentialId: string;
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
 * zurg schema for the ApiIntegrationOAuth2AuthCodeResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const apiIntegrationOAuth2AuthCodeResponse: core.serialization.Schema<
  any,
  ApiIntegrationOAuth2AuthCodeResponse
> = core.serialization.object({
  name: core.serialization.string(),
  provider: core.serialization.string(),
  tokenUrl: core.serialization.property('token_url', core.serialization.string()),
  scopes: core.serialization.list(core.serialization.string()).optional(),
  scopeSeparator: core.serialization.property(
    'scope_separator',
    core.serialization.lazy(() => apiIntegrationOAuth2AuthCodeResponseScopeSeparator).optional(),
  ),
  expiresAt: core.serialization.property('expires_at', core.serialization.string()),
  integrationId: core.serialization.property('integration_id', core.serialization.string()),
  credentialId: core.serialization.property('credential_id', core.serialization.string()),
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
export const apiIntegrationOAuth2AuthCodeResponseResponse = apiIntegrationOAuth2AuthCodeResponse;
export const apiIntegrationOAuth2AuthCodeResponseRequest = apiIntegrationOAuth2AuthCodeResponse;
