import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  gptImage25FlareRequestRequest,
  gptImage25FlareRequestResponse,
} from '../../api/types/GptImage25FlareRequest';
import type { GptImage25FlareRequestAspectRatio } from './GptImage25FlareRequestAspectRatio';
import type { GptImage25FlareRequestBackground } from './GptImage25FlareRequestBackground';
import type { GptImage25FlareRequestModelId } from './GptImage25FlareRequestModelId';
import type { GptImage25FlareRequestQuality } from './GptImage25FlareRequestQuality';
import type { GptImage25FlareRequestResolution } from './GptImage25FlareRequestResolution';
import type { ImageReference } from './ImageReference';
import type { WebhookTarget } from './WebhookTarget';

export const GptImage25FlareRequest: core.serialization.Schema<
  GptImage25FlareRequest.Raw,
  ElevenLabs.GptImage25FlareRequest
> = gptImage25FlareRequestResponse as unknown as core.serialization.Schema<
  GptImage25FlareRequest.Raw,
  ElevenLabs.GptImage25FlareRequest
>;

export declare namespace GptImage25FlareRequest {
  export interface Raw {
    webhook?: WebhookTarget.Raw | null;
    prompt: string;
    images?: ImageReference.Raw[] | null;
    mask?: ImageReference.Raw | null;
    quality?: GptImage25FlareRequestQuality.Raw | null;
    aspect_ratio?: GptImage25FlareRequestAspectRatio.Raw | null;
    resolution?: GptImage25FlareRequestResolution.Raw | null;
    background?: GptImage25FlareRequestBackground.Raw | null;
    model_id: GptImage25FlareRequestModelId.Raw;
  }
}
