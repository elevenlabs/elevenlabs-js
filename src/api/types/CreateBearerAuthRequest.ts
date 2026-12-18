import * as core from '../../core';

/**
 * Request model for creating Bearer Auth connections - inherits common settings and includes sensitive fields
 */
export interface CreateBearerAuthRequest {
  name: string;
  provider: string;
  token: string;
}
/**
 * zurg schema for the CreateBearerAuthRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const createBearerAuthRequest: core.serialization.Schema<any, CreateBearerAuthRequest> =
  core.serialization.object({
    name: core.serialization.string(),
    provider: core.serialization.string(),
    token: core.serialization.string(),
  });
export const createBearerAuthRequestResponse = createBearerAuthRequest;
export const createBearerAuthRequestRequest = createBearerAuthRequest;
