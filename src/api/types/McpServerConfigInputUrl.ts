import * as core from '../../core';
import { ConvAiSecretLocator, convAiSecretLocator } from './ConvAiSecretLocator';

/**
 * The URL of the MCP server, if this contains a secret please store as a workspace secret, otherwise store as a plain string. Must use https
 */
export type McpServerConfigInputUrl = string | ConvAiSecretLocator;

export const mcpServerConfigInputUrl: core.serialization.Schema<any, McpServerConfigInputUrl> =
  core.serialization.undiscriminatedUnion([
    core.serialization.string(),
    core.serialization.lazy(() => convAiSecretLocator),
  ]);
export const mcpServerConfigInputUrlResponse = mcpServerConfigInputUrl;
export const mcpServerConfigInputUrlRequest = mcpServerConfigInputUrl;
