import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  gemini3ProImageRequestRequest,
  gemini3ProImageRequestResponse,
} from '../../api/types/Gemini3ProImageRequest';
import type { Gemini3ProImageRequestAspectRatio } from './Gemini3ProImageRequestAspectRatio';
import type { Gemini3ProImageRequestModelId } from './Gemini3ProImageRequestModelId';
import type { Gemini3ProImageRequestResolution } from './Gemini3ProImageRequestResolution';
import type { ImageReference } from './ImageReference';
import type { WebhookTarget } from './WebhookTarget';

export const Gemini3ProImageRequest: core.serialization.Schema<
  Gemini3ProImageRequest.Raw,
  ElevenLabs.Gemini3ProImageRequest
> = gemini3ProImageRequestResponse as unknown as core.serialization.Schema<
  Gemini3ProImageRequest.Raw,
  ElevenLabs.Gemini3ProImageRequest
>;

export declare namespace Gemini3ProImageRequest {
  export interface Raw {
    webhook?: WebhookTarget.Raw | null;
    prompt: string;
    model_id: Gemini3ProImageRequestModelId.Raw;
    images?: ImageReference.Raw[] | null;
    aspect_ratio?: Gemini3ProImageRequestAspectRatio.Raw | null;
    resolution?: Gemini3ProImageRequestResolution.Raw | null;
  }
}
