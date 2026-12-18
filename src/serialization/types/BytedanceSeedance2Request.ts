import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  bytedanceSeedance2RequestRequest,
  bytedanceSeedance2RequestResponse,
} from '../../api/types/BytedanceSeedance2Request';
import type { AudioReference } from './AudioReference';
import type { BytedanceSeedance2RequestAspectRatio } from './BytedanceSeedance2RequestAspectRatio';
import type { BytedanceSeedance2RequestModelId } from './BytedanceSeedance2RequestModelId';
import type { BytedanceSeedance2RequestResolution } from './BytedanceSeedance2RequestResolution';
import type { ImageReference } from './ImageReference';
import type { VideoReference } from './VideoReference';
import type { WebhookTarget } from './WebhookTarget';

export const BytedanceSeedance2Request: core.serialization.Schema<
  BytedanceSeedance2Request.Raw,
  ElevenLabs.BytedanceSeedance2Request
> = bytedanceSeedance2RequestResponse as unknown as core.serialization.Schema<
  BytedanceSeedance2Request.Raw,
  ElevenLabs.BytedanceSeedance2Request
>;

export declare namespace BytedanceSeedance2Request {
  export interface Raw {
    webhook?: WebhookTarget.Raw | null;
    prompt: string;
    aspect_ratio?: BytedanceSeedance2RequestAspectRatio.Raw | null;
    duration_secs?: number | null;
    seed?: number | null;
    generate_audio?: boolean | null;
    start_frame?: ImageReference.Raw | null;
    end_frame?: ImageReference.Raw | null;
    images?: ImageReference.Raw[] | null;
    videos?: VideoReference.Raw[] | null;
    audios?: AudioReference.Raw[] | null;
    model_id: BytedanceSeedance2RequestModelId.Raw;
    resolution?: BytedanceSeedance2RequestResolution.Raw | null;
  }
}
