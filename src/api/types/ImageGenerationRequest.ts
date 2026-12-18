import * as core from '../../core';
import { GptImage1Request as _GptImage1Request, gptImage1Request } from './GptImage1Request';
import { GptImage15Request as _GptImage15Request, gptImage15Request } from './GptImage15Request';
import { GptImage2Request as _GptImage2Request, gptImage2Request } from './GptImage2Request';
import {
  GptImage25SunburstRequest as _GptImage25SunburstRequest,
  gptImage25SunburstRequest,
} from './GptImage25SunburstRequest';
import {
  GptImage25FlareRequest as _GptImage25FlareRequest,
  gptImage25FlareRequest,
} from './GptImage25FlareRequest';
import {
  GptImage26SunburstRequest as _GptImage26SunburstRequest,
  gptImage26SunburstRequest,
} from './GptImage26SunburstRequest';
import {
  GptImage26FlareRequest as _GptImage26FlareRequest,
  gptImage26FlareRequest,
} from './GptImage26FlareRequest';
import {
  Gemini25FlashImageRequest as _Gemini25FlashImageRequest,
  gemini25FlashImageRequest,
} from './Gemini25FlashImageRequest';
import {
  Gemini3ProImageRequest as _Gemini3ProImageRequest,
  gemini3ProImageRequest,
} from './Gemini3ProImageRequest';
import {
  Gemini31FlashImageRequest as _Gemini31FlashImageRequest,
  gemini31FlashImageRequest,
} from './Gemini31FlashImageRequest';
import {
  Gemini31FlashLiteImageRequest as _Gemini31FlashLiteImageRequest,
  gemini31FlashLiteImageRequest,
} from './Gemini31FlashLiteImageRequest';
import {
  BytedanceSeedream5LiteRequest as _BytedanceSeedream5LiteRequest,
  bytedanceSeedream5LiteRequest,
} from './BytedanceSeedream5LiteRequest';
import {
  BytedanceSeedream5ProRequest as _BytedanceSeedream5ProRequest,
  bytedanceSeedream5ProRequest,
} from './BytedanceSeedream5ProRequest';

export type ImageGenerationRequest =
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

export namespace ImageGenerationRequest {
  export interface GptImage1 extends _GptImage1Request {
    modelId: 'gpt-image-1';
  }
  export interface GptImage15 extends _GptImage15Request {
    modelId: 'gpt-image-1.5';
  }
  export interface GptImage2 extends _GptImage2Request {
    modelId: 'gpt-image-2';
  }
  export interface GptImage25Sunburst extends _GptImage25SunburstRequest {
    modelId: 'gpt-image-2.5-sunburst';
  }
  export interface GptImage25Flare extends _GptImage25FlareRequest {
    modelId: 'gpt-image-2.5-flare';
  }
  export interface GptImage26Sunburst extends _GptImage26SunburstRequest {
    modelId: 'gpt-image-2.6-sunburst';
  }
  export interface GptImage26Flare extends _GptImage26FlareRequest {
    modelId: 'gpt-image-2.6-flare';
  }
  export interface Gemini25FlashImage extends _Gemini25FlashImageRequest {
    modelId: 'gemini-2.5-flash-image';
  }
  export interface Gemini3ProImage extends _Gemini3ProImageRequest {
    modelId: 'gemini-3-pro-image';
  }
  export interface Gemini31FlashImage extends _Gemini31FlashImageRequest {
    modelId: 'gemini-3.1-flash-image';
  }
  export interface Gemini31FlashLiteImage extends _Gemini31FlashLiteImageRequest {
    modelId: 'gemini-3.1-flash-lite-image';
  }
  export interface BytedanceSeedream5Lite extends _BytedanceSeedream5LiteRequest {
    modelId: 'bytedance-seedream-5-lite';
  }
  export interface BytedanceSeedream5Pro extends _BytedanceSeedream5ProRequest {
    modelId: 'bytedance-seedream-5-pro';
  }
}

export const imageGenerationRequest: core.serialization.Schema<any, ImageGenerationRequest> =
  core.serialization.union(core.serialization.discriminant('modelId', 'model_id'), {
    'gpt-image-1': core.serialization.lazyObject(
      () => gptImage1Request as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    'gpt-image-1.5': core.serialization.lazyObject(
      () => gptImage15Request as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    'gpt-image-2': core.serialization.lazyObject(
      () => gptImage2Request as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    'gpt-image-2.5-sunburst': core.serialization.lazyObject(
      () => gptImage25SunburstRequest as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    'gpt-image-2.5-flare': core.serialization.lazyObject(
      () => gptImage25FlareRequest as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    'gpt-image-2.6-sunburst': core.serialization.lazyObject(
      () => gptImage26SunburstRequest as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    'gpt-image-2.6-flare': core.serialization.lazyObject(
      () => gptImage26FlareRequest as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    'gemini-2.5-flash-image': core.serialization.lazyObject(
      () => gemini25FlashImageRequest as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    'gemini-3-pro-image': core.serialization.lazyObject(
      () => gemini3ProImageRequest as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    'gemini-3.1-flash-image': core.serialization.lazyObject(
      () => gemini31FlashImageRequest as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    'gemini-3.1-flash-lite-image': core.serialization.lazyObject(
      () => gemini31FlashLiteImageRequest as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    'bytedance-seedream-5-lite': core.serialization.lazyObject(
      () => bytedanceSeedream5LiteRequest as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    'bytedance-seedream-5-pro': core.serialization.lazyObject(
      () => bytedanceSeedream5ProRequest as unknown as core.serialization.ObjectSchema<any, any>,
    ),
  });
export const imageGenerationRequestResponse = imageGenerationRequest;
export const imageGenerationRequestRequest = imageGenerationRequest;
