import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  bytedanceSeedance2MiniRequestRequest,
  bytedanceSeedance2MiniRequestResponse,
} from '../../api/types/BytedanceSeedance2MiniRequest';
import type { AudioReference } from './AudioReference';
import type { BytedanceSeedance2MiniRequestAspectRatio } from './BytedanceSeedance2MiniRequestAspectRatio';
import type { BytedanceSeedance2MiniRequestModelId } from './BytedanceSeedance2MiniRequestModelId';
import type { BytedanceSeedance2MiniRequestResolution } from './BytedanceSeedance2MiniRequestResolution';
import type { ImageReference } from './ImageReference';
import type { VideoReference } from './VideoReference';
import type { WebhookTarget } from './WebhookTarget';

export const BytedanceSeedance2MiniRequest: core.serialization.Schema<
  BytedanceSeedance2MiniRequest.Raw,
  ElevenLabs.BytedanceSeedance2MiniRequest
> = bytedanceSeedance2MiniRequestResponse as unknown as core.serialization.Schema<
  BytedanceSeedance2MiniRequest.Raw,
  ElevenLabs.BytedanceSeedance2MiniRequest
>;

export declare namespace BytedanceSeedance2MiniRequest {
  export interface Raw {
    webhook?: WebhookTarget.Raw | null;
    prompt: string;
    aspect_ratio?: BytedanceSeedance2MiniRequestAspectRatio.Raw | null;
    duration_secs?: number | null;
    seed?: number | null;
    generate_audio?: boolean | null;
    start_frame?: ImageReference.Raw | null;
    end_frame?: ImageReference.Raw | null;
    images?: ImageReference.Raw[] | null;
    videos?: VideoReference.Raw[] | null;
    audios?: AudioReference.Raw[] | null;
    model_id: BytedanceSeedance2MiniRequestModelId.Raw;
    resolution?: BytedanceSeedance2MiniRequestResolution.Raw | null;
  }
}
