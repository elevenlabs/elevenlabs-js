import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  textToSpeechGenerationRequestRequest,
  textToSpeechGenerationRequestResponse,
} from '../../api/types/TextToSpeechGenerationRequest';
import type { ElevenFlashV25Request as _ElevenFlashV25Request } from './ElevenFlashV25Request';
import type { ElevenMultilingualV2Request as _ElevenMultilingualV2Request } from './ElevenMultilingualV2Request';
import type { ElevenV3Request as _ElevenV3Request } from './ElevenV3Request';

export const TextToSpeechGenerationRequest: core.serialization.Schema<
  TextToSpeechGenerationRequest.Raw,
  ElevenLabs.TextToSpeechGenerationRequest
> = textToSpeechGenerationRequestResponse;

export declare namespace TextToSpeechGenerationRequest {
  export type Raw =
    | TextToSpeechGenerationRequest.ElevenFlashV25
    | TextToSpeechGenerationRequest.ElevenMultilingualV2
    | TextToSpeechGenerationRequest.ElevenV3;

  export interface ElevenFlashV25 extends _ElevenFlashV25Request.Raw {
    model_id: 'eleven_flash_v2_5';
  }
  export interface ElevenMultilingualV2 extends _ElevenMultilingualV2Request.Raw {
    model_id: 'eleven_multilingual_v2';
  }
  export interface ElevenV3 extends _ElevenV3Request.Raw {
    model_id: 'eleven_v3';
  }
}
