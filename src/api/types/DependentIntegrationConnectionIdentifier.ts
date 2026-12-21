import * as core from '../../core';

/**
 * Identifier for an integration connection that depends on an auth connection
 */
export interface DependentIntegrationConnectionIdentifier {
  id: string;
  name: string;
}
/**
 * zurg schema for the DependentIntegrationConnectionIdentifier model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dependentIntegrationConnectionIdentifier: core.serialization.Schema<
  any,
  DependentIntegrationConnectionIdentifier
> = core.serialization.object({
  id: core.serialization.string(),
  name: core.serialization.string(),
});
export const dependentIntegrationConnectionIdentifierResponse =
  dependentIntegrationConnectionIdentifier;
export const dependentIntegrationConnectionIdentifierRequest =
  dependentIntegrationConnectionIdentifier;
