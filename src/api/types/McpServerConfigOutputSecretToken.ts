import * as core from '../../core';
import { ConvAiSecretLocator, convAiSecretLocator } from './ConvAiSecretLocator';
import { ConvAiUserSecretDbModel, convAiUserSecretDbModel } from './ConvAiUserSecretDbModel';

/**
 * The secret token (Authorization header) stored as a workspace secret or in-place secret
 */
export type McpServerConfigOutputSecretToken = ConvAiSecretLocator | ConvAiUserSecretDbModel;

export const mcpServerConfigOutputSecretToken: core.serialization.Schema<
  any,
  McpServerConfigOutputSecretToken
> = core.serialization.undiscriminatedUnion([
  core.serialization.lazy(() => convAiSecretLocator),
  core.serialization.lazy(() => convAiUserSecretDbModel),
]);
export const mcpServerConfigOutputSecretTokenResponse = mcpServerConfigOutputSecretToken;
export const mcpServerConfigOutputSecretTokenRequest = mcpServerConfigOutputSecretToken;
