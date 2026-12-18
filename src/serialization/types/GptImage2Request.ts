import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  gptImage2RequestRequest,
  gptImage2RequestResponse,
} from '../../api/types/GptImage2Request';
import type { GptImage2RequestAspectRatio } from './GptImage2RequestAspectRatio';
import type { GptImage2RequestModelId } from './GptImage2RequestModelId';
import type { GptImage2RequestQuality } from './GptImage2RequestQuality';
import type { GptImage2RequestResolution } from './GptImage2RequestResolution';
import type { ImageReference } from './ImageReference';
import type { WebhookTarget } from './WebhookTarget';

export const GptImage2Request: core.serialization.Schema<
  GptImage2Request.Raw,
  ElevenLabs.GptImage2Request
> = gptImage2RequestResponse as unknown as core.serialization.Schema<
  GptImage2Request.Raw,
  ElevenLabs.GptImage2Request
>;

export declare namespace GptImage2Request {
  export interface Raw {
    webhook?: WebhookTarget.Raw | null;
    prompt: string;
    images?: ImageReference.Raw[] | null;
    mask?: ImageReference.Raw | null;
    quality?: GptImage2RequestQuality.Raw | null;
    model_id: GptImage2RequestModelId.Raw;
    aspect_ratio?: GptImage2RequestAspectRatio.Raw | null;
    resolution?: GptImage2RequestResolution.Raw | null;
  }
}
