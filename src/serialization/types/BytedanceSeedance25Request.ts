import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  bytedanceSeedance25RequestRequest,
  bytedanceSeedance25RequestResponse,
} from '../../api/types/BytedanceSeedance25Request';
import type { AudioReference } from './AudioReference';
import type { BytedanceSeedance25RequestAspectRatio } from './BytedanceSeedance25RequestAspectRatio';
import type { BytedanceSeedance25RequestModelId } from './BytedanceSeedance25RequestModelId';
import type { BytedanceSeedance25RequestResolution } from './BytedanceSeedance25RequestResolution';
import type { ImageReference } from './ImageReference';
import type { VideoReference } from './VideoReference';
import type { WebhookTarget } from './WebhookTarget';

export const BytedanceSeedance25Request: core.serialization.Schema<
  BytedanceSeedance25Request.Raw,
  ElevenLabs.BytedanceSeedance25Request
> = bytedanceSeedance25RequestResponse as unknown as core.serialization.Schema<
  BytedanceSeedance25Request.Raw,
  ElevenLabs.BytedanceSeedance25Request
>;

export declare namespace BytedanceSeedance25Request {
  export interface Raw {
    webhook?: WebhookTarget.Raw | null;
    model_id: BytedanceSeedance25RequestModelId.Raw;
    prompt: string;
    aspect_ratio?: BytedanceSeedance25RequestAspectRatio.Raw | null;
    resolution?: BytedanceSeedance25RequestResolution.Raw | null;
    duration_secs?: number | null;
    generate_audio?: boolean | null;
    start_frame?: ImageReference.Raw | null;
    end_frame?: ImageReference.Raw | null;
    images?: ImageReference.Raw[] | null;
    videos?: VideoReference.Raw[] | null;
    audios?: AudioReference.Raw[] | null;
  }
}
