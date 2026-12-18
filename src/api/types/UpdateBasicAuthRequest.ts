import * as core from '../../core';

export interface UpdateBasicAuthRequest {
  provider?: string;
  username?: string;
  password?: string;
}
/**
 * zurg schema for the UpdateBasicAuthRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const updateBasicAuthRequest: core.serialization.Schema<any, UpdateBasicAuthRequest> =
  core.serialization.object({
    provider: core.serialization.string().optional(),
    username: core.serialization.string().optional(),
    password: core.serialization.string().optional(),
  });
export const updateBasicAuthRequestResponse = updateBasicAuthRequest;
export const updateBasicAuthRequestRequest = updateBasicAuthRequest;
