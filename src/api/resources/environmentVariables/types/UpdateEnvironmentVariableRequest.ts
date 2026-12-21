import * as core from '../../../../core';
import {
  UpdateEnvironmentVariableRequestValuesValue,
  updateEnvironmentVariableRequestValuesValue,
} from './UpdateEnvironmentVariableRequestValuesValue';

export interface UpdateEnvironmentVariableRequest {
  /** Values to replace. Set to null to remove the value for an environment (except 'production'). */
  values: Record<string, UpdateEnvironmentVariableRequestValuesValue>;
}
/**
 * zurg schema for the UpdateEnvironmentVariableRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const updateEnvironmentVariableRequest: core.serialization.Schema<
  any,
  UpdateEnvironmentVariableRequest
> = core.serialization.object({
  values: core.serialization.record(
    core.serialization.string(),
    core.serialization.lazy(() => updateEnvironmentVariableRequestValuesValue),
  ),
});
export const updateEnvironmentVariableRequestResponse = updateEnvironmentVariableRequest;
export const updateEnvironmentVariableRequestRequest = updateEnvironmentVariableRequest;
