import * as core from '../../core';
import {
  AuthConnectionDependencies,
  authConnectionDependencies,
} from './AuthConnectionDependencies';
import { AuthConnectionStatus, authConnectionStatus } from './AuthConnectionStatus';

/**
 * Response model for integration-managed OAuth2 password-grant auth connections
 */
export interface OAuth2PasswordGrantResponse {
  name: string;
  provider: string;
  tokenUrl: string;
  username: string;
  /** The integration credential whose registered app is the OAuth client */
  credentialId: string;
  scopes?: string[];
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
 * zurg schema for the OAuth2PasswordGrantResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const oAuth2PasswordGrantResponse: core.serialization.Schema<
  any,
  OAuth2PasswordGrantResponse
> = core.serialization.object({
  name: core.serialization.string(),
  provider: core.serialization.string(),
  tokenUrl: core.serialization.property('token_url', core.serialization.string()),
  username: core.serialization.string(),
  credentialId: core.serialization.property('credential_id', core.serialization.string()),
  scopes: core.serialization.list(core.serialization.string()).optional(),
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
export const oAuth2PasswordGrantResponseResponse = oAuth2PasswordGrantResponse;
export const oAuth2PasswordGrantResponseRequest = oAuth2PasswordGrantResponse;
