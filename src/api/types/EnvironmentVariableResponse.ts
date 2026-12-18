import * as core from '../../core';
import {
  EnvironmentVariableResponseType,
  environmentVariableResponseType,
} from './EnvironmentVariableResponseType';
import {
  EnvironmentVariableResponseValues,
  environmentVariableResponseValues,
} from './EnvironmentVariableResponseValues';

export interface EnvironmentVariableResponse {
  label: string;
  createdAtUnixSecs: number;
  updatedAtUnixSecs: number;
  createdByUserId?: string;
  type: EnvironmentVariableResponseType;
  id: string;
  workspaceId: string;
  values: EnvironmentVariableResponseValues;
}
/**
 * zurg schema for the EnvironmentVariableResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const environmentVariableResponse: core.serialization.Schema<
  any,
  EnvironmentVariableResponse
> = core.serialization.object({
  label: core.serialization.string(),
  createdAtUnixSecs: core.serialization.property(
    'created_at_unix_secs',
    core.serialization.number(),
  ),
  updatedAtUnixSecs: core.serialization.property(
    'updated_at_unix_secs',
    core.serialization.number(),
  ),
  createdByUserId: core.serialization.property(
    'created_by_user_id',
    core.serialization.string().optional(),
  ),
  type: core.serialization.lazy(() => environmentVariableResponseType),
  id: core.serialization.string(),
  workspaceId: core.serialization.property('workspace_id', core.serialization.string()),
  values: core.serialization.lazy(() => environmentVariableResponseValues),
});
export const environmentVariableResponseResponse = environmentVariableResponse;
export const environmentVariableResponseRequest = environmentVariableResponse;
