import * as core from '../../core';

/**
 * A model that represents an tool dependent on a knowledge base/tools
to which the user has no direct access.
 */
export interface DependentUnknownToolIdentifier {
  id: string;
}
/**
 * zurg schema for the DependentUnknownToolIdentifier model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dependentUnknownToolIdentifier: core.serialization.Schema<
  any,
  DependentUnknownToolIdentifier
> = core.serialization.object({
  id: core.serialization.string(),
});
export const dependentUnknownToolIdentifierResponse = dependentUnknownToolIdentifier;
export const dependentUnknownToolIdentifierRequest = dependentUnknownToolIdentifier;
