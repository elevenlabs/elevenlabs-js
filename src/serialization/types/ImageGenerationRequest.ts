import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  imageGenerationRequestRequest,
  imageGenerationRequestResponse,
} from '../../api/types/ImageGenerationRequest';
import type { BytedanceSeedream5LiteRequest as _BytedanceSeedream5LiteRequest } from './BytedanceSeedream5LiteRequest';
import type { BytedanceSeedream5ProRequest as _BytedanceSeedream5ProRequest } from './BytedanceSeedream5ProRequest';
import type { Gemini25FlashImageRequest as _Gemini25FlashImageRequest } from './Gemini25FlashImageRequest';
import type { Gemini31FlashImageRequest as _Gemini31FlashImageRequest } from './Gemini31FlashImageRequest';
import type { Gemini31FlashLiteImageRequest as _Gemini31FlashLiteImageRequest } from './Gemini31FlashLiteImageRequest';
import type { Gemini3ProImageRequest as _Gemini3ProImageRequest } from './Gemini3ProImageRequest';
import type { GptImage15Request as _GptImage15Request } from './GptImage15Request';
import type { GptImage1Request as _GptImage1Request } from './GptImage1Request';
import type { GptImage25FlareRequest as _GptImage25FlareRequest } from './GptImage25FlareRequest';
import type { GptImage25SunburstRequest as _GptImage25SunburstRequest } from './GptImage25SunburstRequest';
import type { GptImage26FlareRequest as _GptImage26FlareRequest } from './GptImage26FlareRequest';
import type { GptImage26SunburstRequest as _GptImage26SunburstRequest } from './GptImage26SunburstRequest';
import type { GptImage2Request as _GptImage2Request } from './GptImage2Request';

export const ImageGenerationRequest: core.serialization.Schema<
  ImageGenerationRequest.Raw,
  ElevenLabs.ImageGenerationRequest
> = imageGenerationRequestResponse;

export declare namespace ImageGenerationRequest {
  export type Raw =
    | ImageGenerationRequest.GptImage1
    | ImageGenerationRequest.GptImage15
    | ImageGenerationRequest.GptImage2
    | ImageGenerationRequest.GptImage25Sunburst
    | ImageGenerationRequest.GptImage25Flare
    | ImageGenerationRequest.GptImage26Sunburst
    | ImageGenerationRequest.GptImage26Flare
    | ImageGenerationRequest.Gemini25FlashImage
    | ImageGenerationRequest.Gemini3ProImage
    | ImageGenerationRequest.Gemini31FlashImage
    | ImageGenerationRequest.Gemini31FlashLiteImage
    | ImageGenerationRequest.BytedanceSeedream5Lite
    | ImageGenerationRequest.BytedanceSeedream5Pro;

  export interface GptImage1 extends _GptImage1Request.Raw {
    model_id: 'gpt-image-1';
  }
  export interface GptImage15 extends _GptImage15Request.Raw {
    model_id: 'gpt-image-1.5';
  }
  export interface GptImage2 extends _GptImage2Request.Raw {
    model_id: 'gpt-image-2';
  }
  export interface GptImage25Sunburst extends _GptImage25SunburstRequest.Raw {
    model_id: 'gpt-image-2.5-sunburst';
  }
  export interface GptImage25Flare extends _GptImage25FlareRequest.Raw {
    model_id: 'gpt-image-2.5-flare';
  }
  export interface GptImage26Sunburst extends _GptImage26SunburstRequest.Raw {
    model_id: 'gpt-image-2.6-sunburst';
  }
  export interface GptImage26Flare extends _GptImage26FlareRequest.Raw {
    model_id: 'gpt-image-2.6-flare';
  }
  export interface Gemini25FlashImage extends _Gemini25FlashImageRequest.Raw {
    model_id: 'gemini-2.5-flash-image';
  }
  export interface Gemini3ProImage extends _Gemini3ProImageRequest.Raw {
    model_id: 'gemini-3-pro-image';
  }
  export interface Gemini31FlashImage extends _Gemini31FlashImageRequest.Raw {
    model_id: 'gemini-3.1-flash-image';
  }
  export interface Gemini31FlashLiteImage extends _Gemini31FlashLiteImageRequest.Raw {
    model_id: 'gemini-3.1-flash-lite-image';
  }
  export interface BytedanceSeedream5Lite extends _BytedanceSeedream5LiteRequest.Raw {
    model_id: 'bytedance-seedream-5-lite';
  }
  export interface BytedanceSeedream5Pro extends _BytedanceSeedream5ProRequest.Raw {
    model_id: 'bytedance-seedream-5-pro';
  }
}
