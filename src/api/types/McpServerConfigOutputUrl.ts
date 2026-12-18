import * as core from '../../core';
import { ConvAiSecretLocator, convAiSecretLocator } from './ConvAiSecretLocator';

/**
 * The URL of the MCP server, if this contains a secret please store as a workspace secret, otherwise store as a plain string. Must use https
 */
export type McpServerConfigOutputUrl = string | ConvAiSecretLocator;

export const mcpServerConfigOutputUrl: core.serialization.Schema<any, McpServerConfigOutputUrl> =
  core.serialization.undiscriminatedUnion([
    core.serialization.string(),
    core.serialization.lazy(() => convAiSecretLocator),
  ]);
export const mcpServerConfigOutputUrlResponse = mcpServerConfigOutputUrl;
export const mcpServerConfigOutputUrlRequest = mcpServerConfigOutputUrl;
