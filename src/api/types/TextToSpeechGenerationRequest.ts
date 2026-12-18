import * as core from '../../core';
import {
  ElevenFlashV25Request as _ElevenFlashV25Request,
  elevenFlashV25Request,
} from './ElevenFlashV25Request';
import {
  ElevenMultilingualV2Request as _ElevenMultilingualV2Request,
  elevenMultilingualV2Request,
} from './ElevenMultilingualV2Request';
import { ElevenV3Request as _ElevenV3Request, elevenV3Request } from './ElevenV3Request';

export type TextToSpeechGenerationRequest =
  | TextToSpeechGenerationRequest.ElevenFlashV25
  | TextToSpeechGenerationRequest.ElevenMultilingualV2
  | TextToSpeechGenerationRequest.ElevenV3;

export namespace TextToSpeechGenerationRequest {
  export interface ElevenFlashV25 extends _ElevenFlashV25Request {
    modelId: 'eleven_flash_v2_5';
  }
  export interface ElevenMultilingualV2 extends _ElevenMultilingualV2Request {
    modelId: 'eleven_multilingual_v2';
  }
  export interface ElevenV3 extends _ElevenV3Request {
    modelId: 'eleven_v3';
  }
}

export const textToSpeechGenerationRequest: core.serialization.Schema<
  any,
  TextToSpeechGenerationRequest
> = core.serialization.union(core.serialization.discriminant('modelId', 'model_id'), {
  eleven_flash_v2_5: core.serialization.lazyObject(
    () => elevenFlashV25Request as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  eleven_multilingual_v2: core.serialization.lazyObject(
    () => elevenMultilingualV2Request as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  eleven_v3: core.serialization.lazyObject(
    () => elevenV3Request as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const textToSpeechGenerationRequestResponse = textToSpeechGenerationRequest;
export const textToSpeechGenerationRequestRequest = textToSpeechGenerationRequest;
