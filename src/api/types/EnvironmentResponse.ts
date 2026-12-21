import * as core from '../../core';

export interface EnvironmentResponse {
  /** Name of the environment, e.g. 'staging'. */
  name: string;
  /** When the environment was created or one of its values last changed. Unset when neither is known. */
  updatedAtUnixSecs?: number;
  /** Unset for 'production' and when the creator is not known. */
  createdByUserId?: string;
}
/**
 * zurg schema for the EnvironmentResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const environmentResponse: core.serialization.Schema<any, EnvironmentResponse> =
  core.serialization.object({
    name: core.serialization.string(),
    updatedAtUnixSecs: core.serialization.property(
      'updated_at_unix_secs',
      core.serialization.number().optional(),
    ),
    createdByUserId: core.serialization.property(
      'created_by_user_id',
      core.serialization.string().optional(),
    ),
  });
export const environmentResponseResponse = environmentResponse;
export const environmentResponseRequest = environmentResponse;
