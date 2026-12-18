import * as core from '../../core';
import { AllowlistItem, allowlistItem } from './AllowlistItem';

export interface AuthSettings {
  /** If set to true, starting a conversation with an agent will require a signed token */
  enableAuth?: boolean;
  /** A list of hosts that are allowed to start conversations with the agent */
  allowlist?: AllowlistItem[];
  /** When enabled, connections with no origin header will be rejected. If the allowlist is empty, this option has no effect. */
  requireOriginHeader?: boolean;
  /** A shareable token that can be used to start a conversation with the agent */
  shareableToken?: string;
}
/**
 * zurg schema for the AuthSettings model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const authSettings: core.serialization.Schema<any, AuthSettings> = core.serialization.object(
  {
    enableAuth: core.serialization.property('enable_auth', core.serialization.boolean().optional()),
    allowlist: core.serialization.list(core.serialization.lazy(() => allowlistItem)).optional(),
    requireOriginHeader: core.serialization.property(
      'require_origin_header',
      core.serialization.boolean().optional(),
    ),
    shareableToken: core.serialization.property(
      'shareable_token',
      core.serialization.string().optional(),
    ),
  },
);
export const authSettingsResponse = authSettings;
export const authSettingsRequest = authSettings;
