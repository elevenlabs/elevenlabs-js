import * as core from '../../core';

/**
 * A model that represents an agent dependent on a knowledge base/tools
to which the user has no direct access.
 */
export interface DependentUnknownAgentIdentifier {
  /** If the agent is a transitive dependent, contains IDs of the resources that the agent depends on directly. */
  referencedResourceIds?: string[];
  id: string;
}
/**
 * zurg schema for the DependentUnknownAgentIdentifier model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dependentUnknownAgentIdentifier: core.serialization.Schema<
  any,
  DependentUnknownAgentIdentifier
> = core.serialization.object({
  referencedResourceIds: core.serialization.property(
    'referenced_resource_ids',
    core.serialization.list(core.serialization.string()).optional(),
  ),
  id: core.serialization.string(),
});
export const dependentUnknownAgentIdentifierResponse = dependentUnknownAgentIdentifier;
export const dependentUnknownAgentIdentifierRequest = dependentUnknownAgentIdentifier;
