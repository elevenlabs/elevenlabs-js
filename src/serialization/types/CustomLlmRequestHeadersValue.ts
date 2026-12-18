import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  customLlmRequestHeadersValueRequest,
  customLlmRequestHeadersValueResponse,
} from '../../api/types/CustomLlmRequestHeadersValue';
import type { ConvAiDynamicVariable } from './ConvAiDynamicVariable';
import type { ConvAiEnvVarLocator } from './ConvAiEnvVarLocator';
import type { ConvAiSecretLocator } from './ConvAiSecretLocator';

export const CustomLlmRequestHeadersValue: core.serialization.Schema<
  CustomLlmRequestHeadersValue.Raw,
  ElevenLabs.CustomLlmRequestHeadersValue
> = customLlmRequestHeadersValueResponse;

export declare namespace CustomLlmRequestHeadersValue {
  export type Raw =
    | string
    | ConvAiSecretLocator.Raw
    | ConvAiDynamicVariable.Raw
    | ConvAiEnvVarLocator.Raw;
}
