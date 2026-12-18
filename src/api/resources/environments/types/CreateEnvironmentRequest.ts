import * as core from '../../../../core';

export interface CreateEnvironmentRequest {
  /** Unique name of the environment, e.g. 'staging'. */
  name: string;
}
/**
 * zurg schema for the CreateEnvironmentRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const createEnvironmentRequest: core.serialization.Schema<any, CreateEnvironmentRequest> =
  core.serialization.object({
    name: core.serialization.string(),
  });
export const createEnvironmentRequestResponse = createEnvironmentRequest;
export const createEnvironmentRequestRequest = createEnvironmentRequest;
