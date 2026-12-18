import * as core from '../../core';

export interface UpdateOAuth2ClientCredsRequest {
  provider?: string;
  clientId?: string;
  scopes?: string[];
  extraParams?: Record<string, string>;
  basicAuthInHeader?: boolean;
  clientSecret?: string;
  customHeaders?: Record<string, string>;
}
/**
 * zurg schema for the UpdateOAuth2ClientCredsRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const updateOAuth2ClientCredsRequest: core.serialization.Schema<
  any,
  UpdateOAuth2ClientCredsRequest
> = core.serialization.object({
  provider: core.serialization.string().optional(),
  clientId: core.serialization.property('client_id', core.serialization.string().optional()),
  scopes: core.serialization.list(core.serialization.string()).optional(),
  extraParams: core.serialization.property(
    'extra_params',
    core.serialization.record(core.serialization.string(), core.serialization.string()).optional(),
  ),
  basicAuthInHeader: core.serialization.property(
    'basic_auth_in_header',
    core.serialization.boolean().optional(),
  ),
  clientSecret: core.serialization.property(
    'client_secret',
    core.serialization.string().optional(),
  ),
  customHeaders: core.serialization.property(
    'custom_headers',
    core.serialization.record(core.serialization.string(), core.serialization.string()).optional(),
  ),
});
export const updateOAuth2ClientCredsRequestResponse = updateOAuth2ClientCredsRequest;
export const updateOAuth2ClientCredsRequestRequest = updateOAuth2ClientCredsRequest;
