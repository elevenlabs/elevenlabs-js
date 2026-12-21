import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  gemini31FlashImageRequestRequest,
  gemini31FlashImageRequestResponse,
} from '../../api/types/Gemini31FlashImageRequest';
import type { Gemini31FlashImageRequestAspectRatio } from './Gemini31FlashImageRequestAspectRatio';
import type { Gemini31FlashImageRequestModelId } from './Gemini31FlashImageRequestModelId';
import type { Gemini31FlashImageRequestResolution } from './Gemini31FlashImageRequestResolution';
import type { ImageReference } from './ImageReference';
import type { WebhookTarget } from './WebhookTarget';

export const Gemini31FlashImageRequest: core.serialization.Schema<
  Gemini31FlashImageRequest.Raw,
  ElevenLabs.Gemini31FlashImageRequest
> = gemini31FlashImageRequestResponse as unknown as core.serialization.Schema<
  Gemini31FlashImageRequest.Raw,
  ElevenLabs.Gemini31FlashImageRequest
>;

export declare namespace Gemini31FlashImageRequest {
  export interface Raw {
    webhook?: WebhookTarget.Raw | null;
    prompt: string;
    model_id: Gemini31FlashImageRequestModelId.Raw;
    images?: ImageReference.Raw[] | null;
    aspect_ratio?: Gemini31FlashImageRequestAspectRatio.Raw | null;
    resolution?: Gemini31FlashImageRequestResolution.Raw | null;
  }
}
