import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  gptImage26SunburstRequestRequest,
  gptImage26SunburstRequestResponse,
} from '../../api/types/GptImage26SunburstRequest';
import type { GptImage26SunburstRequestAspectRatio } from './GptImage26SunburstRequestAspectRatio';
import type { GptImage26SunburstRequestBackground } from './GptImage26SunburstRequestBackground';
import type { GptImage26SunburstRequestModelId } from './GptImage26SunburstRequestModelId';
import type { GptImage26SunburstRequestQuality } from './GptImage26SunburstRequestQuality';
import type { GptImage26SunburstRequestResolution } from './GptImage26SunburstRequestResolution';
import type { ImageReference } from './ImageReference';
import type { WebhookTarget } from './WebhookTarget';

export const GptImage26SunburstRequest: core.serialization.Schema<
  GptImage26SunburstRequest.Raw,
  ElevenLabs.GptImage26SunburstRequest
> = gptImage26SunburstRequestResponse as unknown as core.serialization.Schema<
  GptImage26SunburstRequest.Raw,
  ElevenLabs.GptImage26SunburstRequest
>;

export declare namespace GptImage26SunburstRequest {
  export interface Raw {
    webhook?: WebhookTarget.Raw | null;
    prompt: string;
    images?: ImageReference.Raw[] | null;
    mask?: ImageReference.Raw | null;
    quality?: GptImage26SunburstRequestQuality.Raw | null;
    aspect_ratio?: GptImage26SunburstRequestAspectRatio.Raw | null;
    resolution?: GptImage26SunburstRequestResolution.Raw | null;
    background?: GptImage26SunburstRequestBackground.Raw | null;
    model_id: GptImage26SunburstRequestModelId.Raw;
  }
}
