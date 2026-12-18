import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  creatifyAuroraRequestRequest,
  creatifyAuroraRequestResponse,
} from '../../api/types/CreatifyAuroraRequest';
import type { AudioReference } from './AudioReference';
import type { CreatifyAuroraRequestModelId } from './CreatifyAuroraRequestModelId';
import type { CreatifyAuroraRequestResolution } from './CreatifyAuroraRequestResolution';
import type { ImageReference } from './ImageReference';
import type { WebhookTarget } from './WebhookTarget';

export const CreatifyAuroraRequest: core.serialization.Schema<
  CreatifyAuroraRequest.Raw,
  ElevenLabs.CreatifyAuroraRequest
> = creatifyAuroraRequestResponse as unknown as core.serialization.Schema<
  CreatifyAuroraRequest.Raw,
  ElevenLabs.CreatifyAuroraRequest
>;

export declare namespace CreatifyAuroraRequest {
  export interface Raw {
    webhook?: WebhookTarget.Raw | null;
    model_id: CreatifyAuroraRequestModelId.Raw;
    image: ImageReference.Raw;
    audio: AudioReference.Raw;
    resolution?: CreatifyAuroraRequestResolution.Raw | null;
    guidance_scale?: number | null;
    audio_guidance_scale?: number | null;
  }
}
