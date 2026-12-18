import * as core from '../../core';
import { ConvAiSecretLocator, convAiSecretLocator } from './ConvAiSecretLocator';
import { ConvAiDynamicVariable, convAiDynamicVariable } from './ConvAiDynamicVariable';

export type SpeechEngineConfigRequestHeadersValue =
  | string
  | ConvAiSecretLocator
  | ConvAiDynamicVariable;

export const speechEngineConfigRequestHeadersValue: core.serialization.Schema<
  any,
  SpeechEngineConfigRequestHeadersValue
> = core.serialization.undiscriminatedUnion([
  core.serialization.string(),
  core.serialization.lazy(() => convAiSecretLocator),
  core.serialization.lazy(() => convAiDynamicVariable),
]);
export const speechEngineConfigRequestHeadersValueResponse = speechEngineConfigRequestHeadersValue;
export const speechEngineConfigRequestHeadersValueRequest = speechEngineConfigRequestHeadersValue;
