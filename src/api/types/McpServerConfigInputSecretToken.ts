import * as core from '../../core';
import { ConvAiSecretLocator, convAiSecretLocator } from './ConvAiSecretLocator';
import { ConvAiUserSecretDbModel, convAiUserSecretDbModel } from './ConvAiUserSecretDbModel';

/**
 * The secret token (Authorization header) stored as a workspace secret or in-place secret
 */
export type McpServerConfigInputSecretToken = ConvAiSecretLocator | ConvAiUserSecretDbModel;

export const mcpServerConfigInputSecretToken: core.serialization.Schema<
  any,
  McpServerConfigInputSecretToken
> = core.serialization.undiscriminatedUnion([
  core.serialization.lazy(() => convAiSecretLocator),
  core.serialization.lazy(() => convAiUserSecretDbModel),
]);
export const mcpServerConfigInputSecretTokenResponse = mcpServerConfigInputSecretToken;
export const mcpServerConfigInputSecretTokenRequest = mcpServerConfigInputSecretToken;
