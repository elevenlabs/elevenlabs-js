import * as core from '../../core';
import {
  DependentAvailableAgentIdentifierAccessLevel,
  dependentAvailableAgentIdentifierAccessLevel,
} from './DependentAvailableAgentIdentifierAccessLevel';

export interface DependentAvailableAgentIdentifier {
  /** If the agent is a transitive dependent, contains IDs of the resources that the agent depends on directly. */
  referencedResourceIds?: string[];
  id: string;
  name: string;
  createdAtUnixSecs: number;
  accessLevel: DependentAvailableAgentIdentifierAccessLevel;
}
/**
 * zurg schema for the DependentAvailableAgentIdentifier model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dependentAvailableAgentIdentifier: core.serialization.Schema<
  any,
  DependentAvailableAgentIdentifier
> = core.serialization.object({
  referencedResourceIds: core.serialization.property(
    'referenced_resource_ids',
    core.serialization.list(core.serialization.string()).optional(),
  ),
  id: core.serialization.string(),
  name: core.serialization.string(),
  createdAtUnixSecs: core.serialization.property(
    'created_at_unix_secs',
    core.serialization.number(),
  ),
  accessLevel: core.serialization.property(
    'access_level',
    core.serialization.lazy(() => dependentAvailableAgentIdentifierAccessLevel),
  ),
});
export const dependentAvailableAgentIdentifierResponse = dependentAvailableAgentIdentifier;
export const dependentAvailableAgentIdentifierRequest = dependentAvailableAgentIdentifier;
