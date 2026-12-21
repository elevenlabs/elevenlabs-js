import * as core from '../../core';

/**
 * Request model for creating Basic Auth connections - inherits common settings and includes sensitive fields
 */
export interface CreateBasicAuthRequest {
  name: string;
  provider: string;
  username: string;
  password: string;
}
/**
 * zurg schema for the CreateBasicAuthRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const createBasicAuthRequest: core.serialization.Schema<any, CreateBasicAuthRequest> =
  core.serialization.object({
    name: core.serialization.string(),
    provider: core.serialization.string(),
    username: core.serialization.string(),
    password: core.serialization.string(),
  });
export const createBasicAuthRequestResponse = createBasicAuthRequest;
export const createBasicAuthRequestRequest = createBasicAuthRequest;
