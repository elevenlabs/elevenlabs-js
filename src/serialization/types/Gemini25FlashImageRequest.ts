import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  gemini25FlashImageRequestRequest,
  gemini25FlashImageRequestResponse,
} from '../../api/types/Gemini25FlashImageRequest';
import type { Gemini25FlashImageRequestAspectRatio } from './Gemini25FlashImageRequestAspectRatio';
import type { Gemini25FlashImageRequestModelId } from './Gemini25FlashImageRequestModelId';
import type { ImageReference } from './ImageReference';
import type { WebhookTarget } from './WebhookTarget';

export const Gemini25FlashImageRequest: core.serialization.Schema<
  Gemini25FlashImageRequest.Raw,
  ElevenLabs.Gemini25FlashImageRequest
> = gemini25FlashImageRequestResponse as unknown as core.serialization.Schema<
  Gemini25FlashImageRequest.Raw,
  ElevenLabs.Gemini25FlashImageRequest
>;

export declare namespace Gemini25FlashImageRequest {
  export interface Raw {
    webhook?: WebhookTarget.Raw | null;
    prompt: string;
    model_id: Gemini25FlashImageRequestModelId.Raw;
    images?: ImageReference.Raw[] | null;
    aspect_ratio?: Gemini25FlashImageRequestAspectRatio.Raw | null;
  }
}
