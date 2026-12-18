import * as core from '../../core';

/**
 * Request model for creating auth connections - inherits common settings and includes sensitive fields
 */
export interface CreateOAuth2ClientCredsRequest {
  name: string;
  provider: string;
  clientId: string;
  tokenUrl: string;
  scopes?: string[];
  extraParams?: Record<string, string>;
  /** If True, send client credentials in Authorization header as Basic Auth instead of request body */
  basicAuthInHeader?: boolean;
  clientSecret: string;
  customHeaders?: Record<string, string>;
}
/**
 * zurg schema for the CreateOAuth2ClientCredsRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const createOAuth2ClientCredsRequest: core.serialization.Schema<
  any,
  CreateOAuth2ClientCredsRequest
> = core.serialization.object({
  name: core.serialization.string(),
  provider: core.serialization.string(),
  clientId: core.serialization.property('client_id', core.serialization.string()),
  tokenUrl: core.serialization.property('token_url', core.serialization.string()),
  scopes: core.serialization.list(core.serialization.string()).optional(),
  extraParams: core.serialization.property(
    'extra_params',
    core.serialization.record(core.serialization.string(), core.serialization.string()).optional(),
  ),
  basicAuthInHeader: core.serialization.property(
    'basic_auth_in_header',
    core.serialization.boolean().optional(),
  ),
  clientSecret: core.serialization.property('client_secret', core.serialization.string()),
  customHeaders: core.serialization.property(
    'custom_headers',
    core.serialization.record(core.serialization.string(), core.serialization.string()).optional(),
  ),
});
export const createOAuth2ClientCredsRequestResponse = createOAuth2ClientCredsRequest;
export const createOAuth2ClientCredsRequestRequest = createOAuth2ClientCredsRequest;
