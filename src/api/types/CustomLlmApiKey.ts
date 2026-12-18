import * as core from '../../core';
import { ConvAiSecretLocator, convAiSecretLocator } from './ConvAiSecretLocator';
import { ConvAiEnvVarLocator, convAiEnvVarLocator } from './ConvAiEnvVarLocator';

/**
 * The API key for authentication. Either a workspace secret reference {'secret_id': '...'} or an environment variable reference {'env_var_label': '...'}.
 */
export type CustomLlmApiKey = ConvAiSecretLocator | ConvAiEnvVarLocator;

export const customLlmApiKey: core.serialization.Schema<any, CustomLlmApiKey> =
  core.serialization.undiscriminatedUnion([
    core.serialization.lazy(() => convAiSecretLocator),
    core.serialization.lazy(() => convAiEnvVarLocator),
  ]);
export const customLlmApiKeyResponse = customLlmApiKey;
export const customLlmApiKeyRequest = customLlmApiKey;
