import * as core from '../../core';
import {
  AuthConnectionDependenciesToolsItem,
  authConnectionDependenciesToolsItem,
} from './AuthConnectionDependenciesToolsItem';
import {
  AuthConnectionDependenciesMcpServersItem,
  authConnectionDependenciesMcpServersItem,
} from './AuthConnectionDependenciesMcpServersItem';
import {
  DependentIntegrationConnectionIdentifier,
  dependentIntegrationConnectionIdentifier,
} from './DependentIntegrationConnectionIdentifier';
import {
  DependentEnvironmentVariableIdentifier,
  dependentEnvironmentVariableIdentifier,
} from './DependentEnvironmentVariableIdentifier';

/**
 * Dependencies that use an auth connection
 */
export interface AuthConnectionDependencies {
  tools?: AuthConnectionDependenciesToolsItem[];
  mcpServers?: AuthConnectionDependenciesMcpServersItem[];
  integrationConnections?: DependentIntegrationConnectionIdentifier[];
  environmentVariables?: DependentEnvironmentVariableIdentifier[];
}
/**
 * zurg schema for the AuthConnectionDependencies model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const authConnectionDependencies: core.serialization.Schema<
  any,
  AuthConnectionDependencies
> = core.serialization.object({
  tools: core.serialization
    .list(core.serialization.lazy(() => authConnectionDependenciesToolsItem))
    .optional(),
  mcpServers: core.serialization.property(
    'mcp_servers',
    core.serialization
      .list(core.serialization.lazy(() => authConnectionDependenciesMcpServersItem))
      .optional(),
  ),
  integrationConnections: core.serialization.property(
    'integration_connections',
    core.serialization
      .list(core.serialization.lazy(() => dependentIntegrationConnectionIdentifier))
      .optional(),
  ),
  environmentVariables: core.serialization.property(
    'environment_variables',
    core.serialization
      .list(core.serialization.lazy(() => dependentEnvironmentVariableIdentifier))
      .optional(),
  ),
});
export const authConnectionDependenciesResponse = authConnectionDependencies;
export const authConnectionDependenciesRequest = authConnectionDependencies;
