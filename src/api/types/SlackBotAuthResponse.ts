import * as core from '../../core';
import {
  SlackBotAuthResponseProvider,
  slackBotAuthResponseProvider,
} from './SlackBotAuthResponseProvider';
import {
  AuthConnectionDependencies,
  authConnectionDependencies,
} from './AuthConnectionDependencies';
import { AuthConnectionStatus, authConnectionStatus } from './AuthConnectionStatus';

/**
 * Response model for the internal Slack BYO bot auth connection.
 */
export interface SlackBotAuthResponse {
  name: string;
  provider?: SlackBotAuthResponseProvider;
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
 * zurg schema for the SlackBotAuthResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const slackBotAuthResponse: core.serialization.Schema<any, SlackBotAuthResponse> =
  core.serialization.object({
    name: core.serialization.string(),
    provider: core.serialization.lazy(() => slackBotAuthResponseProvider).optional(),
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
export const slackBotAuthResponseResponse = slackBotAuthResponse;
export const slackBotAuthResponseRequest = slackBotAuthResponse;
