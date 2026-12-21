import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  bytedanceSeedance2FastRequestRequest,
  bytedanceSeedance2FastRequestResponse,
} from '../../api/types/BytedanceSeedance2FastRequest';
import type { AudioReference } from './AudioReference';
import type { BytedanceSeedance2FastRequestAspectRatio } from './BytedanceSeedance2FastRequestAspectRatio';
import type { BytedanceSeedance2FastRequestModelId } from './BytedanceSeedance2FastRequestModelId';
import type { BytedanceSeedance2FastRequestResolution } from './BytedanceSeedance2FastRequestResolution';
import type { ImageReference } from './ImageReference';
import type { VideoReference } from './VideoReference';
import type { WebhookTarget } from './WebhookTarget';

export const BytedanceSeedance2FastRequest: core.serialization.Schema<
  BytedanceSeedance2FastRequest.Raw,
  ElevenLabs.BytedanceSeedance2FastRequest
> = bytedanceSeedance2FastRequestResponse as unknown as core.serialization.Schema<
  BytedanceSeedance2FastRequest.Raw,
  ElevenLabs.BytedanceSeedance2FastRequest
>;

export declare namespace BytedanceSeedance2FastRequest {
  export interface Raw {
    webhook?: WebhookTarget.Raw | null;
    prompt: string;
    aspect_ratio?: BytedanceSeedance2FastRequestAspectRatio.Raw | null;
    duration_secs?: number | null;
    seed?: number | null;
    generate_audio?: boolean | null;
    start_frame?: ImageReference.Raw | null;
    end_frame?: ImageReference.Raw | null;
    images?: ImageReference.Raw[] | null;
    videos?: VideoReference.Raw[] | null;
    audios?: AudioReference.Raw[] | null;
    model_id: BytedanceSeedance2FastRequestModelId.Raw;
    resolution?: BytedanceSeedance2FastRequestResolution.Raw | null;
  }
}
