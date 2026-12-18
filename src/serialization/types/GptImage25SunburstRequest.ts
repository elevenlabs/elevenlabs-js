import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  gptImage25SunburstRequestRequest,
  gptImage25SunburstRequestResponse,
} from '../../api/types/GptImage25SunburstRequest';
import type { GptImage25SunburstRequestAspectRatio } from './GptImage25SunburstRequestAspectRatio';
import type { GptImage25SunburstRequestBackground } from './GptImage25SunburstRequestBackground';
import type { GptImage25SunburstRequestModelId } from './GptImage25SunburstRequestModelId';
import type { GptImage25SunburstRequestQuality } from './GptImage25SunburstRequestQuality';
import type { GptImage25SunburstRequestResolution } from './GptImage25SunburstRequestResolution';
import type { ImageReference } from './ImageReference';
import type { WebhookTarget } from './WebhookTarget';

export const GptImage25SunburstRequest: core.serialization.Schema<
  GptImage25SunburstRequest.Raw,
  ElevenLabs.GptImage25SunburstRequest
> = gptImage25SunburstRequestResponse as unknown as core.serialization.Schema<
  GptImage25SunburstRequest.Raw,
  ElevenLabs.GptImage25SunburstRequest
>;

export declare namespace GptImage25SunburstRequest {
  export interface Raw {
    webhook?: WebhookTarget.Raw | null;
    prompt: string;
    images?: ImageReference.Raw[] | null;
    mask?: ImageReference.Raw | null;
    quality?: GptImage25SunburstRequestQuality.Raw | null;
    aspect_ratio?: GptImage25SunburstRequestAspectRatio.Raw | null;
    resolution?: GptImage25SunburstRequestResolution.Raw | null;
    background?: GptImage25SunburstRequestBackground.Raw | null;
    model_id: GptImage25SunburstRequestModelId.Raw;
  }
}
