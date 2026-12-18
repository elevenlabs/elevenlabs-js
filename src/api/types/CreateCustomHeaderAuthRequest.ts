import * as core from '../../core';

export interface CreateCustomHeaderAuthRequest {
  name: string;
  provider: string;
  /** The name of the header to use for authentication (e.g., 'x-api-key') */
  headerName: string;
  token: string;
}
/**
 * zurg schema for the CreateCustomHeaderAuthRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const createCustomHeaderAuthRequest: core.serialization.Schema<
  any,
  CreateCustomHeaderAuthRequest
> = core.serialization.object({
  name: core.serialization.string(),
  provider: core.serialization.string(),
  headerName: core.serialization.property('header_name', core.serialization.string()),
  token: core.serialization.string(),
});
export const createCustomHeaderAuthRequestResponse = createCustomHeaderAuthRequest;
export const createCustomHeaderAuthRequestRequest = createCustomHeaderAuthRequest;
