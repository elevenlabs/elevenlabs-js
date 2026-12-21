import * as core from '../../core';
import {
  AuthConnectionDependencies,
  authConnectionDependencies,
} from './AuthConnectionDependencies';
import { AuthConnectionStatus, authConnectionStatus } from './AuthConnectionStatus';

/**
 * Response model for Custom Header Auth auth connections
 */
export interface CustomHeaderAuthResponse {
  name: string;
  provider: string;
  /** The name of the header to use for authentication (e.g., 'x-api-key') */
  headerName: string;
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
 * zurg schema for the CustomHeaderAuthResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const customHeaderAuthResponse: core.serialization.Schema<any, CustomHeaderAuthResponse> =
  core.serialization.object({
    name: core.serialization.string(),
    provider: core.serialization.string(),
    headerName: core.serialization.property('header_name', core.serialization.string()),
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
export const customHeaderAuthResponseResponse = customHeaderAuthResponse;
export const customHeaderAuthResponseRequest = customHeaderAuthResponse;
