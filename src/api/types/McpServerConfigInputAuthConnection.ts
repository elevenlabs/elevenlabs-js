import * as core from '../../core';
import { AuthConnectionLocator, authConnectionLocator } from './AuthConnectionLocator';
import {
  EnvironmentAuthConnectionLocator,
  environmentAuthConnectionLocator,
} from './EnvironmentAuthConnectionLocator';

/**
 * Optional auth connection to use for authentication with this MCP server
 */
export type McpServerConfigInputAuthConnection =
  | AuthConnectionLocator
  | EnvironmentAuthConnectionLocator;

export const mcpServerConfigInputAuthConnection: core.serialization.Schema<
  any,
  McpServerConfigInputAuthConnection
> = core.serialization.undiscriminatedUnion([
  core.serialization.lazy(() => authConnectionLocator),
  core.serialization.lazy(() => environmentAuthConnectionLocator),
]);
export const mcpServerConfigInputAuthConnectionResponse = mcpServerConfigInputAuthConnection;
export const mcpServerConfigInputAuthConnectionRequest = mcpServerConfigInputAuthConnection;
