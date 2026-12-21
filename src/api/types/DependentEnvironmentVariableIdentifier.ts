import * as core from '../../core';

export interface DependentEnvironmentVariableIdentifier {
  id: string;
  label: string;
}
/**
 * zurg schema for the DependentEnvironmentVariableIdentifier model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dependentEnvironmentVariableIdentifier: core.serialization.Schema<
  any,
  DependentEnvironmentVariableIdentifier
> = core.serialization.object({
  id: core.serialization.string(),
  label: core.serialization.string(),
});
export const dependentEnvironmentVariableIdentifierResponse =
  dependentEnvironmentVariableIdentifier;
export const dependentEnvironmentVariableIdentifierRequest = dependentEnvironmentVariableIdentifier;
