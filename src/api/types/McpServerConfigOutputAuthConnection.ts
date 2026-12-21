import * as core from '../../core';
import { AuthConnectionLocator, authConnectionLocator } from './AuthConnectionLocator';
import {
  EnvironmentAuthConnectionLocator,
  environmentAuthConnectionLocator,
} from './EnvironmentAuthConnectionLocator';

/**
 * Optional auth connection to use for authentication with this MCP server
 */
export type McpServerConfigOutputAuthConnection =
  | AuthConnectionLocator
  | EnvironmentAuthConnectionLocator;

export const mcpServerConfigOutputAuthConnection: core.serialization.Schema<
  any,
  McpServerConfigOutputAuthConnection
> = core.serialization.undiscriminatedUnion([
  core.serialization.lazy(() => authConnectionLocator),
  core.serialization.lazy(() => environmentAuthConnectionLocator),
]);
export const mcpServerConfigOutputAuthConnectionResponse = mcpServerConfigOutputAuthConnection;
export const mcpServerConfigOutputAuthConnectionRequest = mcpServerConfigOutputAuthConnection;
