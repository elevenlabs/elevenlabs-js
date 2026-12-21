import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  gptImage26FlareRequestRequest,
  gptImage26FlareRequestResponse,
} from '../../api/types/GptImage26FlareRequest';
import type { GptImage26FlareRequestAspectRatio } from './GptImage26FlareRequestAspectRatio';
import type { GptImage26FlareRequestBackground } from './GptImage26FlareRequestBackground';
import type { GptImage26FlareRequestModelId } from './GptImage26FlareRequestModelId';
import type { GptImage26FlareRequestQuality } from './GptImage26FlareRequestQuality';
import type { GptImage26FlareRequestResolution } from './GptImage26FlareRequestResolution';
import type { ImageReference } from './ImageReference';
import type { WebhookTarget } from './WebhookTarget';

export const GptImage26FlareRequest: core.serialization.Schema<
  GptImage26FlareRequest.Raw,
  ElevenLabs.GptImage26FlareRequest
> = gptImage26FlareRequestResponse as unknown as core.serialization.Schema<
  GptImage26FlareRequest.Raw,
  ElevenLabs.GptImage26FlareRequest
>;

export declare namespace GptImage26FlareRequest {
  export interface Raw {
    webhook?: WebhookTarget.Raw | null;
    prompt: string;
    images?: ImageReference.Raw[] | null;
    mask?: ImageReference.Raw | null;
    quality?: GptImage26FlareRequestQuality.Raw | null;
    aspect_ratio?: GptImage26FlareRequestAspectRatio.Raw | null;
    resolution?: GptImage26FlareRequestResolution.Raw | null;
    background?: GptImage26FlareRequestBackground.Raw | null;
    model_id: GptImage26FlareRequestModelId.Raw;
  }
}
