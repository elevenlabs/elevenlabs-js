import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { customLlmApiKeyRequest, customLlmApiKeyResponse } from '../../api/types/CustomLlmApiKey';
import type { ConvAiEnvVarLocator } from './ConvAiEnvVarLocator';
import type { ConvAiSecretLocator } from './ConvAiSecretLocator';

export const CustomLlmApiKey: core.serialization.Schema<
  CustomLlmApiKey.Raw,
  ElevenLabs.CustomLlmApiKey
> = customLlmApiKeyResponse;

export declare namespace CustomLlmApiKey {
  export type Raw = ConvAiSecretLocator.Raw | ConvAiEnvVarLocator.Raw;
}
