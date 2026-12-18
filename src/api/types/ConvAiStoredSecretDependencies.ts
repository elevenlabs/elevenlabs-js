import * as core from '../../core';
import {
  ConvAiStoredSecretDependenciesToolsItem,
  convAiStoredSecretDependenciesToolsItem,
} from './ConvAiStoredSecretDependenciesToolsItem';
import {
  ConvAiStoredSecretDependenciesAgentsItem,
  convAiStoredSecretDependenciesAgentsItem,
} from './ConvAiStoredSecretDependenciesAgentsItem';
import {
  DependentPhoneNumberIdentifier,
  dependentPhoneNumberIdentifier,
} from './DependentPhoneNumberIdentifier';
import {
  ConvAiStoredSecretDependenciesMcpServersItem,
  convAiStoredSecretDependenciesMcpServersItem,
} from './ConvAiStoredSecretDependenciesMcpServersItem';
import { SecretDependencyType, secretDependencyType } from './SecretDependencyType';

export interface ConvAiStoredSecretDependencies {
  tools: ConvAiStoredSecretDependenciesToolsItem[];
  /** Whether there are more tool dependents beyond the returned preview */
  toolsHasMore?: boolean;
  agents: ConvAiStoredSecretDependenciesAgentsItem[];
  /** Whether there are more agent dependents beyond the returned preview */
  agentsHasMore?: boolean;
  phoneNumbers?: DependentPhoneNumberIdentifier[];
  /** Whether there are more phone number dependents beyond the returned preview */
  phoneNumbersHasMore?: boolean;
  mcpServers?: ConvAiStoredSecretDependenciesMcpServersItem[];
  others: SecretDependencyType[];
}
/**
 * zurg schema for the ConvAiStoredSecretDependencies model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const convAiStoredSecretDependencies: core.serialization.Schema<
  any,
  ConvAiStoredSecretDependencies
> = core.serialization.object({
  tools: core.serialization.list(
    core.serialization.lazy(() => convAiStoredSecretDependenciesToolsItem),
  ),
  toolsHasMore: core.serialization.property(
    'tools_has_more',
    core.serialization.boolean().optional(),
  ),
  agents: core.serialization.list(
    core.serialization.lazy(() => convAiStoredSecretDependenciesAgentsItem),
  ),
  agentsHasMore: core.serialization.property(
    'agents_has_more',
    core.serialization.boolean().optional(),
  ),
  phoneNumbers: core.serialization.property(
    'phone_numbers',
    core.serialization
      .list(core.serialization.lazy(() => dependentPhoneNumberIdentifier))
      .optional(),
  ),
  phoneNumbersHasMore: core.serialization.property(
    'phone_numbers_has_more',
    core.serialization.boolean().optional(),
  ),
  mcpServers: core.serialization.property(
    'mcp_servers',
    core.serialization
      .list(core.serialization.lazy(() => convAiStoredSecretDependenciesMcpServersItem))
      .optional(),
  ),
  others: core.serialization.list(core.serialization.lazy(() => secretDependencyType)),
});
export const convAiStoredSecretDependenciesResponse = convAiStoredSecretDependencies;
export const convAiStoredSecretDependenciesRequest = convAiStoredSecretDependencies;
