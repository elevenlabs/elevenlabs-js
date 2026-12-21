import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  speechEngineConfigRequestHeadersValueRequest,
  speechEngineConfigRequestHeadersValueResponse,
} from '../../api/types/SpeechEngineConfigRequestHeadersValue';
import type { ConvAiDynamicVariable } from './ConvAiDynamicVariable';
import type { ConvAiSecretLocator } from './ConvAiSecretLocator';

export const SpeechEngineConfigRequestHeadersValue: core.serialization.Schema<
  SpeechEngineConfigRequestHeadersValue.Raw,
  ElevenLabs.SpeechEngineConfigRequestHeadersValue
> = speechEngineConfigRequestHeadersValueResponse;

export declare namespace SpeechEngineConfigRequestHeadersValue {
  export type Raw = string | ConvAiSecretLocator.Raw | ConvAiDynamicVariable.Raw;
}
