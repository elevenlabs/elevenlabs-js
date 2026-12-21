import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  gptImage1RequestRequest,
  gptImage1RequestResponse,
} from '../../api/types/GptImage1Request';
import type { GptImage1RequestAspectRatio } from './GptImage1RequestAspectRatio';
import type { GptImage1RequestBackground } from './GptImage1RequestBackground';
import type { GptImage1RequestModelId } from './GptImage1RequestModelId';
import type { GptImage1RequestQuality } from './GptImage1RequestQuality';
import type { ImageReference } from './ImageReference';
import type { WebhookTarget } from './WebhookTarget';

export const GptImage1Request: core.serialization.Schema<
  GptImage1Request.Raw,
  ElevenLabs.GptImage1Request
> = gptImage1RequestResponse as unknown as core.serialization.Schema<
  GptImage1Request.Raw,
  ElevenLabs.GptImage1Request
>;

export declare namespace GptImage1Request {
  export interface Raw {
    webhook?: WebhookTarget.Raw | null;
    prompt: string;
    images?: ImageReference.Raw[] | null;
    mask?: ImageReference.Raw | null;
    quality?: GptImage1RequestQuality.Raw | null;
    background?: GptImage1RequestBackground.Raw | null;
    aspect_ratio?: GptImage1RequestAspectRatio.Raw | null;
    model_id: GptImage1RequestModelId.Raw;
  }
}
