import * as core from '../../../../../../core';
import {
  AuthConnectionLocator,
  authConnectionLocator,
} from '../../../../../types/AuthConnectionLocator';
import {
  EnvironmentAuthConnectionLocator,
  environmentAuthConnectionLocator,
} from '../../../../../types/EnvironmentAuthConnectionLocator';

/**
 * Optional auth connection to use for authentication with this MCP server
 */
export type McpServerConfigUpdateRequestModelAuthConnection =
  | AuthConnectionLocator
  | EnvironmentAuthConnectionLocator;

export const mcpServerConfigUpdateRequestModelAuthConnection: core.serialization.Schema<
  any,
  McpServerConfigUpdateRequestModelAuthConnection
> = core.serialization.undiscriminatedUnion([
  core.serialization.lazy(() => authConnectionLocator),
  core.serialization.lazy(() => environmentAuthConnectionLocator),
]);
export const mcpServerConfigUpdateRequestModelAuthConnectionResponse =
  mcpServerConfigUpdateRequestModelAuthConnection;
export const mcpServerConfigUpdateRequestModelAuthConnectionRequest =
  mcpServerConfigUpdateRequestModelAuthConnection;
