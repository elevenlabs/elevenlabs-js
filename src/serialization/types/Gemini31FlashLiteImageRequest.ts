import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  gemini31FlashLiteImageRequestRequest,
  gemini31FlashLiteImageRequestResponse,
} from '../../api/types/Gemini31FlashLiteImageRequest';
import type { Gemini31FlashLiteImageRequestAspectRatio } from './Gemini31FlashLiteImageRequestAspectRatio';
import type { Gemini31FlashLiteImageRequestModelId } from './Gemini31FlashLiteImageRequestModelId';
import type { Gemini31FlashLiteImageRequestResolution } from './Gemini31FlashLiteImageRequestResolution';
import type { ImageReference } from './ImageReference';
import type { WebhookTarget } from './WebhookTarget';

export const Gemini31FlashLiteImageRequest: core.serialization.Schema<
  Gemini31FlashLiteImageRequest.Raw,
  ElevenLabs.Gemini31FlashLiteImageRequest
> = gemini31FlashLiteImageRequestResponse as unknown as core.serialization.Schema<
  Gemini31FlashLiteImageRequest.Raw,
  ElevenLabs.Gemini31FlashLiteImageRequest
>;

export declare namespace Gemini31FlashLiteImageRequest {
  export interface Raw {
    webhook?: WebhookTarget.Raw | null;
    prompt: string;
    model_id: Gemini31FlashLiteImageRequestModelId.Raw;
    images?: ImageReference.Raw[] | null;
    aspect_ratio?: Gemini31FlashLiteImageRequestAspectRatio.Raw | null;
    resolution?: Gemini31FlashLiteImageRequestResolution.Raw | null;
  }
}
