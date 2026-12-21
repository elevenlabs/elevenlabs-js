import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  gptImage15RequestRequest,
  gptImage15RequestResponse,
} from '../../api/types/GptImage15Request';
import type { GptImage15RequestAspectRatio } from './GptImage15RequestAspectRatio';
import type { GptImage15RequestBackground } from './GptImage15RequestBackground';
import type { GptImage15RequestModelId } from './GptImage15RequestModelId';
import type { GptImage15RequestQuality } from './GptImage15RequestQuality';
import type { ImageReference } from './ImageReference';
import type { WebhookTarget } from './WebhookTarget';

export const GptImage15Request: core.serialization.Schema<
  GptImage15Request.Raw,
  ElevenLabs.GptImage15Request
> = gptImage15RequestResponse as unknown as core.serialization.Schema<
  GptImage15Request.Raw,
  ElevenLabs.GptImage15Request
>;

export declare namespace GptImage15Request {
  export interface Raw {
    webhook?: WebhookTarget.Raw | null;
    prompt: string;
    images?: ImageReference.Raw[] | null;
    mask?: ImageReference.Raw | null;
    quality?: GptImage15RequestQuality.Raw | null;
    background?: GptImage15RequestBackground.Raw | null;
    aspect_ratio?: GptImage15RequestAspectRatio.Raw | null;
    model_id: GptImage15RequestModelId.Raw;
  }
}
