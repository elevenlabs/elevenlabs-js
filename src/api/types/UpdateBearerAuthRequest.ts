import * as core from '../../core';

export interface UpdateBearerAuthRequest {
  provider?: string;
  token?: string;
}
/**
 * zurg schema for the UpdateBearerAuthRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const updateBearerAuthRequest: core.serialization.Schema<any, UpdateBearerAuthRequest> =
  core.serialization.object({
    provider: core.serialization.string().optional(),
    token: core.serialization.string().optional(),
  });
export const updateBearerAuthRequestResponse = updateBearerAuthRequest;
export const updateBearerAuthRequestRequest = updateBearerAuthRequest;
