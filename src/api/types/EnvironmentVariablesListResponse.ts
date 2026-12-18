import * as core from '../../core';
import {
  EnvironmentVariableResponse,
  environmentVariableResponse,
} from './EnvironmentVariableResponse';

export interface EnvironmentVariablesListResponse {
  environmentVariables: EnvironmentVariableResponse[];
  nextCursor?: string;
  hasMore: boolean;
}
/**
 * zurg schema for the EnvironmentVariablesListResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const environmentVariablesListResponse: core.serialization.Schema<
  any,
  EnvironmentVariablesListResponse
> = core.serialization.object({
  environmentVariables: core.serialization.property(
    'environment_variables',
    core.serialization.list(core.serialization.lazy(() => environmentVariableResponse)),
  ),
  nextCursor: core.serialization.property('next_cursor', core.serialization.string().optional()),
  hasMore: core.serialization.property('has_more', core.serialization.boolean()),
});
export const environmentVariablesListResponseResponse = environmentVariablesListResponse;
export const environmentVariablesListResponseRequest = environmentVariablesListResponse;
